type Tone = "light" | "dark";

type OrnamentProps = {
  tone?: Tone;
  className?: string;
};

const STRIPES = {
  horizontal: { sm: "h-[2px] w-5", md: "h-[2.5px] w-7", lg: "h-[3px] w-10" },
  diagonal: { sm: "h-5 w-[2px]", md: "h-7 w-[2.5px]", lg: "h-10 w-[3px]" },
};
const STRIPE_GAP = { sm: "gap-[3px]", md: "gap-1", lg: "gap-1.5" };

/** Three parallel marks — the adidas stripe language, refined. */
export function ThreeStripes({
  tone = "light",
  orientation = "horizontal",
  className = "",
  size = "md",
}: {
  tone?: Tone;
  orientation?: "horizontal" | "diagonal";
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const stripe = `${STRIPES[orientation][size]} ${tone === "dark" ? "bg-fg-inverse/70" : "bg-fg"}`;
  const layout = orientation === "diagonal" ? "-skew-x-[18deg]" : "flex-col";

  return (
    <span
      className={`inline-flex shrink-0 ${layout} ${STRIPE_GAP[size]} ${className}`}
      aria-hidden="true"
    >
      <span className={stripe} />
      <span className={stripe} />
      <span className={stripe} />
    </span>
  );
}

/** Horizontal rule with three stripes as the center mark. */
export function Ornament({ tone = "light", className = "" }: OrnamentProps) {
  const line = tone === "dark" ? "bg-fg-inverse/20" : "bg-border-strong/50";

  return (
    <div className={`flex items-center gap-5 ${className}`} aria-hidden="true">
      <span className={`h-px flex-1 ${line}`} />
      <ThreeStripes tone={tone} size="sm" />
      <span className={`h-px flex-1 ${line}`} />
    </div>
  );
}

/** Seal combining 三 and three stripes — brand × codex. */
export function SanSeal({
  tone = "light",
  size = "md",
}: {
  tone?: Tone;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "h-12 w-12",
    md: "h-16 w-16",
    lg: "h-24 w-24",
  };
  const text = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-3xl",
  };
  const border =
    tone === "dark" ? "border-fg-inverse/25 text-fg-inverse/80" : "border-border-strong text-fg";

  return (
    <div
      className={`inline-flex flex-col items-center justify-center gap-1.5 border ${sizes[size]} ${border}`}
      aria-hidden="true"
    >
      <ThreeStripes tone={tone} size="sm" orientation="diagonal" />
      <span className={`font-cjk font-medium leading-none ${text[size]}`}>三</span>
    </div>
  );
}
