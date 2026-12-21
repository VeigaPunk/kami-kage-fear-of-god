import { useEffect, useRef, useState } from "react";
import { Ornament, ThreeStripes } from "./Ornament";
import { Picture } from "./Picture";
import { useI18n } from "@/i18n/useI18n";
import { useInView, useReducedMotion } from "@/lib/motion";

const TOTAL = 333;

/** Isolated so the 120ms ticker re-renders only the digits, not the section. */
function SerialNumber() {
  const ref = useRef<HTMLSpanElement>(null);
  const [serial, setSerial] = useState(1);
  const inView = useInView(ref);
  const reducedMotion = useReducedMotion();
  const ticking = inView && !reducedMotion;

  useEffect(() => {
    if (!ticking) return;
    const id = window.setInterval(() => {
      setSerial((n) => (n >= TOTAL ? 1 : n + 1));
    }, 120);
    return () => window.clearInterval(id);
  }, [ticking]);

  return (
    <span ref={ref}>
      <span className="text-fg-inverse/30">#</span>
      {String(serial).padStart(3, "0")}
    </span>
  );
}

export function LimitedSet() {
  const { t } = useI18n();

  return (
    <section id="limited" className="border-b border-border bg-bg-ink text-fg-inverse">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <ThreeStripes tone="dark" size="sm" orientation="diagonal" />
              <span className="h-px w-6 shrink-0 bg-fg-inverse/20" />
              <span
                className="whitespace-nowrap font-cjk text-sm tracking-wide-cjk text-fg-inverse/65"
                lang="zh"
              >
                祝融
              </span>
              <span className="h-px w-6 shrink-0 bg-fg-inverse/20" />
              <p className="font-body text-[10px] font-medium uppercase tracking-label text-fg-inverse/65">
                {t.limited.kicker}
              </p>
            </div>

            <h2 className="mt-5 font-display text-4xl tracking-display text-balance sm:text-5xl lg:text-[3.5rem]">
              {t.limited.titleBefore}{" "}
              <span className="whitespace-nowrap font-cjk not-italic" lang="zh">
                三三三
              </span>{" "}
              {t.limited.titleAfter}
            </h2>

            <Ornament tone="dark" className="mt-7 max-w-[7rem]" />

            <p className="mt-7 max-w-md font-body text-sm leading-relaxed text-fg-inverse/65 text-pretty sm:text-[0.95rem]">
              {t.limited.body}
            </p>

            {/* Elegant plaque */}
            <div className="mt-10 border border-fg-inverse/12 bg-fg-inverse/[0.03] p-7 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-body text-[10px] uppercase tracking-label text-fg-inverse/70">
                    {t.limited.plaque}
                  </p>
                  <p
                    className="mt-4 font-mono text-4xl tabular-nums tracking-tight text-fg-inverse sm:text-5xl"
                    aria-hidden="true"
                  >
                    <SerialNumber />
                  </p>
                  <p className="sr-only">{t.limited.srSerial}</p>
                  <p className="mt-1 font-body text-[11px] text-fg-inverse/70">
                    {t.limited.of} {TOTAL}
                  </p>
                </div>
                <div className="flex flex-col items-center gap-3 border border-fg-inverse/20 px-4 py-3">
                  <ThreeStripes tone="dark" size="sm" orientation="diagonal" />
                  <span
                    className="font-cjk text-xl leading-none tracking-wide-cjk text-fg-inverse/80"
                    lang="zh"
                    role="img"
                    aria-label={t.limited.sealAria}
                  >
                    三
                    <br />
                    三
                    <br />三
                  </span>
                </div>
              </div>
              <p className="mt-6 border-t border-fg-inverse/10 pt-5 font-body text-xs leading-relaxed text-fg-inverse/50">
                {t.limited.plaqueNote}
              </p>
            </div>

            <ul className="mt-9 space-y-0">
              {t.limited.items.map((line, i) => (
                <li
                  key={line}
                  className="flex items-baseline gap-4 border-b border-fg-inverse/10 py-4 font-body text-sm text-fg-inverse/75"
                >
                  <span className="font-cjk text-xs text-fg-inverse/30" aria-hidden="true">
                    {["一", "二", "三", "四"][i]}
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            <figure className="overflow-hidden border border-fg-inverse/10 sm:col-span-2">
              <Picture
                name="set-pairing"
                sizes="(min-width: 80rem) 43rem, (min-width: 64rem) 55vw, 100vw"
                alt={t.limited.setAlt}
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="flex items-center justify-between border-t border-fg-inverse/10 px-5 py-4">
                <span className="font-body text-[10px] uppercase tracking-label text-fg-inverse/65">
                  {t.limited.setCaption}
                </span>
                <ThreeStripes tone="dark" size="sm" orientation="diagonal" />
              </figcaption>
            </figure>
            <figure className="overflow-hidden border border-fg-inverse/10">
              <Picture
                name="leather"
                sizes="(min-width: 80rem) 36rem, (min-width: 64rem) 47vw, (min-width: 40rem) 88vw, 175vw"
                alt={t.limited.leatherAlt}
                className="aspect-square w-full object-cover"
              />
              <figcaption className="border-t border-fg-inverse/10 px-4 py-3 font-body text-[10px] uppercase tracking-label text-fg-inverse/65">
                {t.limited.leatherCaption}
              </figcaption>
            </figure>
            <figure className="overflow-hidden border border-fg-inverse/10">
              <Picture
                name="randoseru"
                sizes="(min-width: 80rem) 32rem, (min-width: 64rem) 41vw, (min-width: 40rem) 74vw, 149vw"
                alt={t.limited.bagAlt}
                className="aspect-square w-full object-cover"
              />
              <figcaption className="border-t border-fg-inverse/10 px-4 py-3 font-body text-[10px] uppercase tracking-label text-fg-inverse/65">
                {t.limited.bagCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
