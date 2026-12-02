import type { ReactNode } from "react";
import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import { cn } from "@/utils/cn";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
};

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <Reveal y={14} className={cn("game-heading group/head max-w-2xl", align === "center" ? "mx-auto text-center" : "")}>
      <span className={cn("game-heading-eyebrow inline-flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-400", align === "center" && "flex-row")}>
        <span aria-hidden className="game-heading-line h-px w-6 transition-[width] duration-500 group-hover/head:w-10" />
        <AmbientText variant="eyebrow">{eyebrow}</AmbientText>
        {align === "center" && <span aria-hidden className="game-heading-line h-px w-6 transition-[width] duration-500 group-hover/head:w-10" />}
      </span>
      <h2 id={id} className="mt-4 font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]">
        <AmbientText variant="sheen" delay={80}>{title}</AmbientText>
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-zinc-500 sm:text-base">
          <AmbientText variant="breathe" delay={180}>{description}</AmbientText>
        </p>
      )}
    </Reveal>
  );
}
