import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/utils/cn";

type TiltProps = {
  children: ReactNode;
  className?: string;
  /** max tilt angle in degrees */
  max?: number;
};

/** Balanced minimal 3D perspective tilt on hover. */
export default function Tilt({ children, className, max = 3.5 }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1200px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(
      px * max
    ).toFixed(2)}deg) translateY(-3px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transformStyle: "preserve-3d" }}
      className={cn("will-change-transform transition-transform duration-400 ease-out", className)}
    >
      {children}
    </div>
  );
}
