import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("./measure-weight.mjs", import.meta.url));

function run(args) {
  return spawnSync(process.execPath, [script, ...args], { encoding: "utf8" });
}

function makeSite(files) {
  const dir = mkdtempSync(join(tmpdir(), "measure-weight-"));
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(join(dir, name), content);
  }
  return dir;
}

function svg(pad) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><!--${"x".repeat(pad)}--></svg>`;
}

test("usage errors exit 2 with empty stdout", () => {
  for (const args of [["--nope"], ["--json", "--json"], ["site"], ["--dir"]]) {
    const result = run(args);
    assert.equal(result.status, 2, `args: ${args.join(" ")}`);
    assert.equal(result.stdout, "", `args: ${args.join(" ")}`);
  }
});

test("missing directory exits 1", () => {
  const parent = mkdtempSync(join(tmpdir(), "measure-weight-"));
  try {
    const result = run(["--dir", join(parent, "missing")]);
    assert.equal(result.status, 1);
  } finally {
    rmSync(parent, { recursive: true, force: true });
  }
});

test("counts visible resources, skips far lazy image, budgets artifact", () => {
  const html =
    '<!doctype html><html><head><meta charset="utf-8"><title>weight</title></head><body>' +
    '<img src="top.svg" width="10" height="10" alt="">' +
    '<div style="height: 20000px"></div>' +
    '<img src="far.svg" width="10" height="10" loading="lazy" alt="">' +
    "</body></html>\n";
  const topSvg = svg(1000);
  const farSvg = svg(3000);
  const dir = makeSite({ "index.html": html, "top.svg": topSvg, "far.svg": farSvg });
  try {
    const result = run(["--dir", dir, "--json"]);
    assert.equal(result.status, 0, result.stderr);
    const report = JSON.parse(result.stdout);
    const htmlBytes = statSync(join(dir, "index.html")).size;
    const topBytes = statSync(join(dir, "top.svg")).size;
    const farBytes = statSync(join(dir, "far.svg")).size;
    assert.equal(report.initial.bytes, htmlBytes + topBytes);
    assert.equal(
      report.initial.files.some((file) => file.path === "far.svg"),
      false,
    );
    assert.equal(report.artifact.bytes, htmlBytes + topBytes + farBytes);
    assert.equal(report.artifact.files, 3);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("page referencing a missing file exits 1", () => {
  const dir = makeSite({
    "index.html": '<!doctype html><html><body><img src="missing.svg" alt=""></body></html>',
  });
  try {
    const result = run(["--dir", dir, "--json"]);
    assert.equal(result.status, 1);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
