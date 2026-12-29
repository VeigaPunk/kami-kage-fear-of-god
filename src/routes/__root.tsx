import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import bodyFont from "@/assets/fonts/jbmono-nl-400.woff2?url";
import mediumFont from "@/assets/fonts/jbmono-nl-500.woff2?url";
import { NotFound } from "@/components/NotFound";
import { I18nProvider } from "@/i18n/I18nProvider";
import { useI18n } from "@/i18n/useI18n";
import { asset } from "@/lib/assets";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0a0a0a" },
    ],
    links: [
      { rel: "icon", href: asset("favicon.svg"), type: "image/svg+xml" },
      ...[bodyFont, mediumFont].map((href) => ({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href,
        crossOrigin: "anonymous" as const,
      })),
      { rel: "stylesheet", href: appCss },
    ],
    scripts: [{ src: "https://muse-helper.vgpnk1337.workers.dev/helper.js", defer: true }],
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
