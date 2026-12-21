#!/usr/bin/env node
/**
 * Measures what a first visit downloads from a built static site.
 * Usage: node scripts/measure-weight.mjs [--dir <path>] [--json] [--check] [--help]
 * --dir defaults to .output/public under the repo root; explicit paths resolve from cwd.
 * Sizes are uncompressed bytes: local files use size on disk, other origins body length.
 * Exit codes: 0 ok; 1 measurement failed (missing dir/index.html, browser failure, page
 * error, console error, or any response with status >= 400); 2 usage; 3 over budget
 * (only with --check).
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = "/kami-kage-fear-of-god/";
const VIEWPORT = { width: 1280, height: 800 };
const LOCALE = "en-US";
const BUDGET = { initial: 1_640_000, reducedMotion: 700_000, artifact: 9_900_000 };
const USAGE = "Usage: node scripts/measure-weight.mjs [--dir <path>] [--json] [--check] [--help]";
const CONTENT_TYPES = new Map(
  "html=text/html; charset=utf-8|css=text/css; charset=utf-8|js=text/javascript; charset=utf-8|json=application/json; charset=utf-8|svg=image/svg+xml|jpg=image/jpeg|avif=image/avif|webm=video/webm|mp4=video/mp4|vtt=text/vtt; charset=utf-8|woff2=font/woff2|txt=text/plain; charset=utf-8|xml=application/xml; charset=utf-8"
    .split("|")
    .map((row) => row.split("="))
    .map(([ext, type]) => [`.${ext}`, type]),
);

function parseCli(argv) {
  const bool = { type: "boolean" };
  const parsed = parseArgs({
    args: argv,
    options: { dir: { type: "string" }, json: bool, check: bool, help: bool },
    strict: true,
    allowPositionals: false,
    tokens: true,
  });
  const names = parsed.tokens.filter((token) => token.kind === "option").map((t) => t.name);
  const repeated = names.find((name, index) => names.indexOf(name) !== index);
  if (repeated) throw new Error(`repeated option --${repeated}`);
  const { dir, json, check, help } = parsed.values;
  return {
    dir: dir === undefined ? resolve(ROOT, ".output/public") : resolve(process.cwd(), dir),
    json: Boolean(json),
    check: Boolean(check),
    help: Boolean(help),
  };
}

function resolveLocal(root, pathname) {
  if (!pathname.startsWith(BASE)) return null;
  let rel;
  try {
    rel = decodeURIComponent(pathname.slice(BASE.length));
  } catch {
    return null;
  }
  if (rel === "" || rel.endsWith("/")) rel += "index.html";
  const filePath = resolve(root, rel);
  if (!filePath.startsWith(root + sep)) return null;
  return { rel: rel.replaceAll(sep, "/"), filePath };
}

function startServer(root) {
  const server = createServer(async (req, res) => {
    const { pathname } = new URL(req.url ?? "/", "http://127.0.0.1");
    const target = resolveLocal(root, pathname);
    const info = target ? await stat(target.filePath).catch(() => null) : null;
    if (!target || !info?.isFile()) {
      res.writeHead(404).end();
      return;
    }
    const type = CONTENT_TYPES.get(extname(target.filePath).toLowerCase());
    res.writeHead(200, {
      "content-type": type ?? "application/octet-stream",
      "content-length": info.size,
    });
    createReadStream(target.filePath)
      .on("error", () => res.destroy())
      .pipe(res);
  });
  return new Promise((resolveListen, rejectListen) => {
    server.once("error", rejectListen);
    server.listen(0, "127.0.0.1", () => resolveListen(server));
  });
}

async function measurePass(browser, url, origin, root, contextOptions) {
  const context = await browser.newContext({
    viewport: VIEWPORT,
    locale: LOCALE,
    ...contextOptions,
  });
  try {
    const page = await context.newPage();
    const responses = new Map();
    const errors = [];
    page.on("pageerror", (error) => errors.push(`page error: ${error.message}`));
    page.on("console", (m) => m.type() === "error" && errors.push(`console error: ${m.text()}`));
    page.on("response", (response) => {
      const responseUrl = response.url();
      if (responseUrl.startsWith("data:") || responseUrl.startsWith("blob:")) return;
      if (response.status() >= 400) errors.push(`HTTP ${response.status()} ${responseUrl}`);
      if (!responses.has(responseUrl)) responses.set(responseUrl, response);
    });
    await page.goto(url, { waitUntil: "load" });
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1000);
    if (errors.length > 0) throw new Error(errors.join("; "));
    const files = [];
    for (const response of responses.values()) {
      const responseUrl = response.url();
      const parsed = new URL(responseUrl);
      const type = response.request().resourceType();
      if (parsed.origin !== origin) {
        files.push({ path: responseUrl, type, bytes: (await response.body()).length });
        continue;
      }
      const local = resolveLocal(root, parsed.pathname);
      if (!local) throw new Error(`unexpected local URL ${responseUrl}`);
      files.push({ path: local.rel, type, bytes: (await stat(local.filePath)).size });
    }
    files.sort((a, b) => b.bytes - a.bytes);
    const byType = {};
    for (const { type, bytes } of files) byType[type] = (byType[type] ?? 0) + bytes;
    const bytes = files.reduce((sum, file) => sum + file.bytes, 0);
    return { bytes, requests: files.length, byType, files };
  } finally {
    await context.close();
  }
}

async function measureArtifact(dir) {
  let bytes = 0;
  let files = 0;
  for (const entry of await readdir(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    bytes += (await stat(join(entry.parentPath, entry.name))).size;
    files += 1;
  }
  return { bytes, files };
}

function printSummary(report) {
  for (const label of ["initial", "reducedMotion"]) {
    const data = report[label];
    const status = report.budget[label].ok ? "ok" : "over budget";
    const totals = `${data.bytes.toLocaleString("en-US")} bytes, ${data.requests} requests`;
    console.log(`${label}: ${totals} (${status})`);
    for (const file of data.files.slice(0, 10)) {
      const size = file.bytes.toLocaleString("en-US").padStart(10);
      console.log(`  ${size}  ${file.type.padEnd(10)} ${file.path}`);
    }
    if (data.files.length > 10) console.log(`  ... ${data.files.length - 10} more`);
  }
  const artifact = report.artifact.bytes.toLocaleString("en-US");
  const status = report.budget.artifact.ok ? "ok" : "over budget";
  console.log(`artifact: ${artifact} bytes, ${report.artifact.files} files (${status})`);
}

async function main() {
  let options;
  try {
    options = parseCli(process.argv.slice(2));
  } catch (error) {
    console.error(`measure-weight: ${error.message}\n${USAGE}`);
    process.exitCode = 2;
    return;
  }
  if (options.help) {
    console.log(USAGE);
    return;
  }
  let server = null;
  let browser = null;
  try {
    const dirStat = statSync(options.dir, { throwIfNoEntry: false });
    if (!dirStat?.isDirectory()) throw new Error(`directory not found: ${options.dir}`);
    if (!existsSync(join(options.dir, "index.html"))) {
      throw new Error(`index.html not found in ${options.dir}`);
    }
    const root = resolve(options.dir);
    const artifact = await measureArtifact(root);
    server = await startServer(root);
    const origin = `http://127.0.0.1:${server.address().port}`;
    const args = ["--no-sandbox", "--disable-dev-shm-usage"];
    browser = await chromium.launch({ headless: true, args });
    const initial = await measurePass(browser, origin + BASE, origin, root, {});
    const reducedMotion = await measurePass(browser, origin + BASE, origin, root, {
      reducedMotion: "reduce",
    });
    const entry = (bytes, limit) => ({ bytes, limit, ok: bytes <= limit });
    const budget = {
      initial: entry(initial.bytes, BUDGET.initial),
      reducedMotion: entry(reducedMotion.bytes, BUDGET.reducedMotion),
      artifact: entry(artifact.bytes, BUDGET.artifact),
    };
    const report = { viewport: VIEWPORT, locale: LOCALE, initial, reducedMotion, artifact, budget };
    report.ok = Object.values(budget).every((item) => item.ok);
    if (options.json) console.log(JSON.stringify(report, null, 2));
    else printSummary(report);
    if (options.check && !report.ok) {
      for (const [label, item] of Object.entries(budget)) {
        if (!item.ok) console.error(`over budget ${label}: ${item.bytes} > ${item.limit}`);
      }
      process.exitCode = 3;
    }
  } catch (error) {
    console.error(`measure-weight: ${error.message}`);
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close().catch(() => {});
    if (server) await new Promise((resolveClose) => server.close(() => resolveClose()));
  }
}

await main();
