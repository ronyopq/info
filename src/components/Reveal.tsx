import type { CSSProperties, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/utils/cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** stagger delay in ms */
  delay?: number;
  /** vertical travel distance in px */
  y?: number;
  id?: string;
};

/** Fades/slides/blurs children in when scrolled into view. */
export default function Reveal({ children, className, delay = 0, y = 28, id }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const style = {
    transitionDelay: `${delay}ms`,
    "--reveal-y": `${y}px`,
  } as CSSProperties;

  return (
    <div id={id} ref={ref} style={style} className={cn("reveal", inView && "reveal-visible", className)}>
      {children}
    </div>
  );
}
