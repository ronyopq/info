import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Dual-layer vertical slot-roll hover animation for links & labels.
 * 100% sharp minimal typography — zero curves, zero shadows.
 */
export default function RollText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("hover-roll", className)}>
      <span className="hover-roll-track">{children}</span>
      <span aria-hidden className="hover-roll-clone">
        {children}
      </span>
    </span>
  );
}
