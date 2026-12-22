import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { ZhuRong } from "@/components/ZhuRong";
import { Editions } from "@/components/Editions";
import { LimitedSet } from "@/components/LimitedSet";
import { Runway } from "@/components/Runway";
import { Details } from "@/components/Details";
import { Footer } from "@/components/Footer";

const SITE_URL = "https://veigapunk.github.io/kami-kage-fear-of-god/";
// The query makes the address new to X/Twitter, which cached a backpack card for the bare path.
const OG_IMAGE = `${SITE_URL}media/leather.jpg?card=sneaker`;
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

export const Route = createFileRoute("/")({
  // Here rather than in the root route, so the 404 page does not claim to be the home page.
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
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
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Home,
  // The markup is identical for every visitor, so let Vercel's CDN hold it until the next deploy.
  headers: () => ({
    "cache-control": "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
  }),
});

function Home() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const targets = Array.from(document.querySelectorAll("main section:not(#top) > div"));
    if (targets.length === 0) return;
    for (const el of targets) el.classList.add("reveal-scroll");
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-revealed");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.04 },
    );
    for (const el of targets) io.observe(el);
    return () => {
      io.disconnect();
      document.documentElement.classList.remove("js-reveal");
      for (const el of targets) el.classList.remove("reveal-scroll", "is-revealed");
    };
  }, []);

  return (
    <div className="min-h-dvh">
      <SiteNav />
      <main id="main">
        <Hero />
        <Story />
        <ZhuRong />
        <Editions />
        <LimitedSet />
        <Runway />
        <Details />
      </main>
      <Footer />
    </div>
  );
}
