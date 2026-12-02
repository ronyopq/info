import { useRef, useState, type PointerEvent } from "react";
import { MODES, useTheme } from "@/theme/ThemeProvider";
import { useSiteConfig } from "@/config/SiteConfigProvider";
import { cn } from "@/utils/cn";

/**
 * Rebuilt desktop-only left-side pull cord (`lg:` and up).
 * Hangs flush from the top viewport edge; supports click-to-pull,
 * physical drag-down-to-pull, and a minimal hover mode rail.
 */
export default function PullCord() {
  const { mode, setMode, cycle, transitioning } = useTheme();
  const { config } = useSiteConfig();
  const [pullOffset, setPullOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);

  const startY = useRef(0);
  const triggeredByDrag = useRef(false);
  const movedDuringPointer = useRef(false);

  const currentIdx = MODES.findIndex((m) => m.id === mode);
  const current = MODES[currentIdx] ?? MODES[0];

  const triggerPullBounce = () => {
    setPullOffset(36);
    window.setTimeout(() => setPullOffset(0), 420);
  };

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    startY.current = e.clientY;
    triggeredByDrag.current = false;
    movedDuringPointer.current = false;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    const dy = Math.max(0, e.clientY - startY.current);
    if (dy > 4) movedDuringPointer.current = true;
    const damped = Math.min(54, dy * 0.72);
    setPullOffset(damped);

    if (damped >= 28 && !triggeredByDrag.current) {
      triggeredByDrag.current = true;
      cycle();
    }
  };

  const endDrag = () => {
    if (!dragging) return;
    setDragging(false);
    setPullOffset(0);
  };

  const onClick = () => {
    // Keyboard Enter/Space or simple click without drag
    if (movedDuringPointer.current) {
      movedDuringPointer.current = false;
      return;
    }
    triggerPullBounce();
    cycle();
  };

  const baseHeight = 112;
  const cordHeight = baseHeight + pullOffset + (hovered && !dragging && pullOffset === 0 ? 8 : 0);

  if (!config.theme.allowVisitorTheme) return null;

  return (
    <aside
      aria-label="Desktop color theme pull cord"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="no-print fixed left-5 top-0 z-50 hidden select-none flex-col items-center lg:flex xl:left-7"
    >
      {/* Flush ceiling anchor */}
      <span aria-hidden className="block h-[3px] w-4 bg-zinc-900" />

      {/* Interactive cord + architectural pendant */}
      <button
        type="button"
        onClick={onClick}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        aria-label={`Pull cord to switch color mode (current: ${current.label} — ${current.hint})`}
        title={`Pull to switch theme (${current.label}) · or press T`}
        className="group flex cursor-grab flex-col items-center focus-visible:outline-offset-4 active:cursor-grabbing"
      >
        {/* Hairline wire */}
        <span
          aria-hidden
          style={{ height: `${cordHeight}px` }}
          className={cn(
            "block w-px bg-zinc-300 group-hover:bg-zinc-900",
            dragging
              ? "transition-none"
              : "transition-[height,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          )}
        />

        {/* Pendant handle */}
        <span
          aria-hidden
          className={cn(
            "relative flex h-8 w-4 flex-col items-center justify-between border border-zinc-900 bg-white py-1.5 transition-colors duration-300 group-hover:bg-zinc-900",
            transitioning && "border-zinc-500"
          )}
        >
          <span className="block h-px w-2 bg-zinc-900 transition-colors duration-300 group-hover:bg-white" />
          <span className="font-mono text-[8px] font-bold leading-none text-zinc-900 transition-colors duration-300 group-hover:text-white">
            0{currentIdx + 1}
          </span>
          <span className="block h-px w-2 bg-zinc-900 transition-colors duration-300 group-hover:bg-white" />
        </span>

        {/* Vertical mode caption */}
        <span
          aria-hidden
          className="mt-3 font-mono text-[9px] font-semibold uppercase tracking-[0.26em] text-zinc-400 transition-colors duration-300 [writing-mode:vertical-rl] group-hover:text-zinc-900"
        >
          pull · {current.label}
        </span>
      </button>

      {/* Minimal hover flyout rail for direct 4-mode selection */}
      <div
        role="radiogroup"
        aria-label="Color modes"
        className={cn(
          "absolute left-7 top-[104px] flex flex-col border border-zinc-200 bg-white p-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          hovered
            ? "pointer-events-auto translate-x-0 opacity-100"
            : "pointer-events-none -translate-x-2 opacity-0"
        )}
      >
        {MODES.map((m, idx) => {
          const active = m.id === mode;
          return (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => {
                triggerPullBounce();
                setMode(m.id);
              }}
              className={cn(
                "flex items-center gap-2.5 whitespace-nowrap px-2.5 py-1.5 text-left font-mono text-[10px] uppercase tracking-[0.16em] transition-colors duration-200",
                active
                  ? "bg-zinc-900 font-semibold text-white"
                  : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
              )}
            >
              <span className={cn("text-[9px]", active ? "text-zinc-300" : "text-zinc-400")}>
                0{idx + 1}
              </span>
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
