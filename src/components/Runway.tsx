import { Ornament, ThreeStripes } from "./Ornament";
import { media } from "@/lib/assets";
import { useI18n } from "@/i18n/useI18n";

// Without any poster, Chrome paints an opaque grey panel over the still.
const CLEAR_POSTER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E";

export function Runway() {
  const { t } = useI18n();

  return (
    <section id="runway" className="border-b border-border bg-bg">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="font-body text-[10px] font-medium uppercase tracking-label text-fg-subtle">
              {t.runway.kicker}
            </p>
            <h2 className="mt-4 font-display text-4xl tracking-display sm:text-5xl">
              {t.runway.title}
            </h2>
            <Ornament className="mt-6 max-w-[7rem]" />
            <p className="mt-6 max-w-md font-body text-sm leading-relaxed text-fg-muted text-pretty">
              {t.runway.body}
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <dl className="grid grid-cols-3 gap-6">
              {[
                { k: t.runway.venue, v: t.runway.venueValue },
                { k: t.runway.brand, v: "stripes" as const },
                { k: t.runway.codex, v: "祝融" },
              ].map((item) => (
                <div key={item.k}>
                  <dt className="font-body text-[10px] uppercase tracking-label text-fg-subtle">
                    {item.k}
                  </dt>
                  {item.v === "stripes" ? (
                    <dd className="mt-3">
                      <ThreeStripes size="md" orientation="diagonal" />
                    </dd>
                  ) : (
                    <dd
                      className={`mt-2 text-xl tracking-display ${
                        item.v === "祝融" ? "font-cjk" : "font-display"
                      }`}
                    >
                      {item.v}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-14 overflow-hidden bg-bg-ink shadow-border">
          <div className="relative aspect-video w-full">
            {/* Browsers download a video's own `poster` at page load, so the still sits behind it. */}
            <img
              src={media("runway-poster.jpg")}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover outline-none"
            />
            <video
              className="relative h-full w-full object-cover"
              controls
              playsInline
              poster={CLEAR_POSTER}
              preload="none"
            >
              <source src={media("runway.webm")} type="video/webm" />
              <source src={media("runway.mp4")} type="video/mp4" />
              <track
                kind="captions"
                src={media("runway-captions.vtt")}
                srcLang="en"
                label={t.runway.captionsLabel}
                default
              />
            </video>
          </div>
          <div className="flex flex-col gap-2 border-t border-fg-inverse/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-body text-[10px] uppercase tracking-label text-fg-inverse/65">
              {t.runway.caption}
            </p>
            <ThreeStripes tone="dark" size="sm" orientation="diagonal" />
          </div>
        </div>
      </div>
    </section>
  );
}
