import { Link } from "@tanstack/react-router";
import { Ornament, ThreeStripes } from "./Ornament";
import { useI18n } from "@/i18n/useI18n";

export function NotFound() {
  const { t } = useI18n();

  return (
    <main
      id="main"
      className="flex min-h-dvh flex-col items-center justify-center bg-bg-ink px-5 py-24 text-center text-fg-inverse"
    >
      {/* React moves these two into <head>. */}
      <title>{`404 — ${t.notFound.title} — Kami Kage`}</title>
      <meta name="robots" content="noindex" />
      <ThreeStripes tone="dark" size="lg" orientation="diagonal" />
      <p className="mt-8 font-body text-[10px] font-medium uppercase tracking-label text-fg-inverse/65">
        404
      </p>
      <h1 className="mt-4 font-display text-4xl tracking-display text-balance sm:text-6xl">
        {t.notFound.title}
      </h1>
      <Ornament tone="dark" className="mt-8 w-full max-w-[10rem]" />
      <p className="mt-8 max-w-sm font-body text-sm leading-relaxed text-fg-inverse/65 text-pretty">
        {t.notFound.body}
      </p>
      <Link
        to="/"
        className="mt-10 inline-flex h-12 items-center justify-center bg-fg-inverse px-8 font-body text-[10px] font-medium uppercase tracking-label text-fg transition-opacity hover:opacity-90"
      >
        {t.notFound.cta}
      </Link>
    </main>
  );
}
