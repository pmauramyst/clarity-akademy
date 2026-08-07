import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
};

function Eyebrow({ label, centered }: { label: string; centered: boolean }) {
  if (centered) {
    return (
      <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-sage">
        <span className="h-px w-6 bg-sage/40" aria-hidden />
        {label}
        <span className="h-px w-6 bg-sage/40" aria-hidden />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-sage">
      <span className="h-px w-6 bg-sage/40" aria-hidden />
      {label}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <Reveal>
      <div className={`max-w-2xl ${alignment}`}>
        <Eyebrow label={eyebrow} centered={align === "center"} />
        <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </Reveal>
  );
}
