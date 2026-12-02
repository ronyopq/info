import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/utils/cn";

type SpotlightProps = {
  children: ReactNode;
  className?: string;
};

/** Card with a soft radial highlight that follows the cursor. */
export default function Spotlight({ children, className }: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onMouseMove={handleMove} className={cn("spotlight", className)}>
      {children}
    </div>
  );
}
