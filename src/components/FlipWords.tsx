import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

/** Cycles through role titles cleanly with a masked vertical slide-in. */
export default function FlipWords({
  words,
  interval = 4800,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => window.clearInterval(t);
  }, [words.length, interval]);

  return (
    <span aria-hidden className={cn("role-mask", className)}>
      <span key={i} className="role-word">
        {words[i]}
      </span>
    </span>
  );
}
