import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useSiteConfig } from "@/config/SiteConfigProvider";

export type Mode = "light" | "paper" | "dark" | "midnight";

export const MODES: { id: Mode; label: string; hint: string }[] = [
  { id: "light", label: "Light", hint: "Clean white" },
  { id: "paper", label: "Paper", hint: "Warm sepia" },
  { id: "dark", label: "Dark", hint: "Soft graphite" },
  { id: "midnight", label: "Midnight", hint: "Deep blue-black" },
];

type ThemeCtx = {
  mode: Mode;
  setMode: (m: Mode) => void;
  cycle: () => void;
  transitioning: boolean;
};

const Ctx = createContext<ThemeCtx | null>(null);

const GLIDE_DURATION = 560; // smooth, responsive whole-page theme transition
const TRANSITION_CLEANUP = 80;

function readInitial(): Mode {
  if (typeof document === "undefined") return "light";
  const m = document.documentElement.getAttribute("data-theme") as Mode | null;
  return m && MODES.some((x) => x.id === m) ? m : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { config } = useSiteConfig();
  const allowVisitorTheme = config.theme.allowVisitorTheme;
  const [mode, setModeState] = useState<Mode>(readInitial);
  const [transitioning, setTransitioning] = useState(false);
  const timers = useRef<number[]>([]);
  const modeRef = useRef(mode);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) return;
    const themeColors: Record<Mode, string> = {
      light: "#ffffff",
      paper: "#f7f3ea",
      dark: "#0e0e11",
      midnight: "#070a12",
    };
    meta.content = themeColors[mode];
  }, [mode]);

  const setMode = useCallback((next: Mode) => {
    if (!allowVisitorTheme) return;
    const prev = modeRef.current;
    if (next === prev) return;
    modeRef.current = next;
    setModeState(next);
    try {
      localStorage.setItem("rs-theme", next);
    } catch {
      /* ignore */
    }

    clearTimers();
    const html = document.documentElement;
    const parts = Array.from(document.querySelectorAll<HTMLElement>("header, main > *, footer"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Remove any temporary section-level theme pins so every part inherits
    // the same palette from <html> and changes at the same time.
    parts.forEach((el) => el.removeAttribute("data-theme"));

    if (reduce) {
      html.classList.remove("theme-gliding");
      html.setAttribute("data-theme", next);
      setTransitioning(false);
      return;
    }

    setTransitioning(true);
    html.classList.add("theme-gliding");
    void html.offsetWidth; // establish the starting palette before changing it
    html.setAttribute("data-theme", next);

    timers.current.push(
      window.setTimeout(() => {
        html.classList.remove("theme-gliding");
        setTransitioning(false);
        timers.current = [];
      }, GLIDE_DURATION + TRANSITION_CLEANUP)
    );
  }, [allowVisitorTheme]);

  const cycle = useCallback(() => {
    const i = MODES.findIndex((m) => m.id === modeRef.current);
    setMode(MODES[(i + 1) % MODES.length].id);
  }, [setMode]);

  return <Ctx.Provider value={{ mode, setMode, cycle, transitioning }}>{children}</Ctx.Provider>;
}

export function useTheme() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
