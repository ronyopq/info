import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { IconArrowUp } from "./icons";

/** Sticky back-to-top button with a square scroll-progress border. */
export default function BackToTop() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
      setVisible(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div
      className={cn(
        "no-print fixed bottom-5 right-5 z-[80] flex items-center gap-2 transition-all duration-500 sm:bottom-8 sm:right-8",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      )}
    >
      <button
        type="button"
        onClick={toTop}
        aria-label={`Back to top (${Math.round(progress * 100)}% scrolled)`}
        tabIndex={visible ? 0 : -1}
        className="group relative flex h-12 w-12 items-center justify-center bg-white text-zinc-900"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute right-full mr-2 whitespace-nowrap border border-zinc-200 bg-white px-2 py-1 font-mono text-[10px] text-zinc-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          {Math.round(progress * 100)}% · top
        </span>
        <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 h-full w-full">
          <rect x="0.5" y="0.5" width="47" height="47" fill="none" stroke="var(--color-zinc-200)" strokeWidth="1" />
          <rect
            x="1"
            y="1"
            width="46"
            height="46"
            fill="none"
            stroke="var(--color-zinc-900)"
            strokeWidth="2"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={100 - progress * 100}
            style={{ transition: "stroke-dashoffset 0.15s linear" }}
          />
        </svg>
        <IconArrowUp className="relative h-4 w-4 transition-transform duration-500 group-hover:-translate-y-1" />
      </button>
    </div>
  );
}
