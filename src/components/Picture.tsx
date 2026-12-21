import { media } from "@/lib/assets";

/** Each image ships as `<name>.jpg` plus an AVIF per width: `<name>-<width>.avif`. */
const IMAGES = {
  leather: { height: 768, widths: [640, 960, 1408] },
  knit: { height: 752, widths: [640, 960, 1380] },
  "set-pairing": { height: 784, widths: [640, 960, 1168] },
  randoseru: { height: 784, widths: [640, 960, 1168] },
};

type PictureProps = {
  name: keyof typeof IMAGES;
  alt: string;
  /** Rendered width of the image itself, before any `object-cover` crop. */
  sizes: string;
  className?: string;
  priority?: boolean;
};

export function Picture({ name, alt, sizes, className, priority = false }: PictureProps) {
  const { height, widths } = IMAGES[name];

  return (
    <picture className="contents">
      <source
        type="image/avif"
        srcSet={widths.map((w) => `${media(`${name}-${w}.avif`)} ${w}w`).join(", ")}
        sizes={sizes}
      />
      <img
        src={media(`${name}.jpg`)}
        alt={alt}
        width={widths[widths.length - 1]}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
