import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import bodyFont from "@/assets/fonts/dm-sans-latin-opsz-normal.woff2?url";
import displayFont from "@/assets/fonts/cormorant-garamond-latin-400-normal.woff2?url";
import { NotFound } from "@/components/NotFound";
import { I18nProvider } from "@/i18n/I18nProvider";
import { useI18n } from "@/i18n/useI18n";
import { asset } from "@/lib/assets";

const SITE_URL = "https://veigapunk.github.io/kami-kage-fear-of-god/";
// Unique path so X/Twitter re-crawls instead of serving the cached backpack card.
const OG_IMAGE = `${SITE_URL}media/og-leather-sneaker.jpg`;
const TITLE = "adidas Kami Kage × Fear of God — 祝融 · 三三三";
const DESCRIPTION =
  "Editorial exploration of the adidas Kami Kage × Fear of God collaboration — Zhu Rong coded leather set of 333 with matching randoseru.";
const OG_DESCRIPTION =
  "Three stripes. Three threes. One quiet fire — the Zhu Rong coded leather set of 333 with matching randoseru.";
const OG_IMAGE_ALT =
  "Kami Kage leather sneaker — Fear of God Athletics × adidas Originals, shoes only";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  image: OG_IMAGE,
  url: SITE_URL,
  mainEntityOfPage: { "@type": "WebPage", "@id": SITE_URL },
  about: [
    { "@type": "Thing", name: "adidas Kami Kage × Fear of God" },
    { "@type": "Thing", name: "Zhu Rong 祝融 numbered set of 333" },
  ],
  isAccessibleForFree: true,
  inLanguage: "en",
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "theme-color", content: "#0a0a0a" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Kami Kage — Editorial Concept" },
      { property: "og:url", content: SITE_URL },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: OG_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1408" },
      { property: "og:image:height", content: "768" },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: OG_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "icon", href: asset("favicon.svg"), type: "image/svg+xml" },
      ...[bodyFont, displayFont].map((href) => ({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href,
        crossOrigin: "anonymous" as const,
      })),
      { rel: "stylesheet", href: appCss },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: RootDocument,
  notFoundComponent: NotFound,
});

function RootDocument() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-dvh bg-bg text-fg antialiased">
        <I18nProvider>
          <SkipLink />
          <Outlet />
        </I18nProvider>
        <Scripts />
      </body>
    </html>
  );
}

function SkipLink() {
  const { t } = useI18n();

  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-fg focus:px-4 focus:py-2 focus:font-body focus:text-xs focus:uppercase focus:tracking-label focus:text-fg-inverse"
    >
      {t.skip}
    </a>
  );
}
