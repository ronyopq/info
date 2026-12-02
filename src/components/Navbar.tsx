import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { usePortfolio } from "@/content/PortfolioProvider";
import { useSiteConfig } from "@/config/SiteConfigProvider";
import { useTheme } from "@/theme/ThemeProvider";
import RollText from "./RollText";
import { openPalette } from "./CommandPalette";
import { IconArrowUpRight, IconClose, IconCommand, IconMenu, IconMoon, IconSun } from "./icons";

const LINKS = [
  { label: "Expertise", href: "#expertise" },
  { label: "Programmes", href: "#programmes" },
  { label: "Case studies", href: "#case-studies" },
  { label: "Selected work", href: "#selected-work" },
  { label: "Insights", href: "#insights" },
  { label: "Experience", href: "#experience" },
  { label: "Approach", href: "#approach" },
  { label: "Tools", href: "#tools" },
  { label: "Education", href: "#education" },
];

export default function Navbar() {
  const { content } = usePortfolio();
  const { config } = useSiteConfig();
  const { mode, setMode } = useTheme();
  const isDark = mode === "dark" || mode === "midnight";
  const toggleTheme = () => setMode(isDark ? "light" : "dark");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const els = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-300",
        scrolled || open
          ? "border-b border-zinc-200 bg-white/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div aria-hidden className="absolute inset-x-0 top-0 h-[2px]">
        <div
          className="h-full bg-zinc-900 transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 md:h-[4.5rem]"
      >
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center bg-zinc-900 font-display text-sm font-bold text-white">
            {config.branding.monogram || content.profile.monogram}
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-semibold text-zinc-900">
              <RollText>{config.branding.shortName || content.profile.name}</RollText>
            </span>
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
              {config.branding.tagline}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {LINKS.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative block px-3 py-2 text-sm font-medium transition-colors duration-300",
                    isActive ? "text-zinc-900" : "text-zinc-500 hover:text-zinc-900"
                  )}
                >
                  <RollText>{l.label}</RollText>
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 bottom-1 h-[1.5px] origin-left bg-zinc-900 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={isDark}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="hover-curtain flex h-9 w-9 items-center justify-center border border-zinc-200 bg-white text-zinc-600 transition-colors hover:text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
          >
            <span className="relative flex h-4 w-4 items-center justify-center">
              <IconSun
                aria-hidden="true"
                className={cn(
                  "theme-toggle-icon absolute h-4 w-4 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0"
                )}
              />
              <IconMoon
                aria-hidden="true"
                className={cn(
                  "theme-toggle-icon absolute h-4 w-4 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isDark ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100"
                )}
              />
            </span>
          </button>
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command menu (Ctrl or Cmd + K)"
            title="Quick actions (⌘K)"
            className="hover-curtain hidden h-9 items-center gap-1.5 border border-zinc-200 bg-white px-2.5 font-mono text-[11px] text-zinc-500 sm:flex"
          >
            <IconCommand className="h-3.5 w-3.5" />K
          </button>
          <a
            href="#contact"
            className="btn-shine group hidden items-center gap-2 bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 xl:inline-flex"
          >
            <RollText className="[&_.hover-roll-clone]:!text-white">Contact</RollText>
            <IconArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="hover-curtain flex h-10 w-10 items-center justify-center border border-zinc-200 bg-white text-zinc-700 xl:hidden"
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "grid overflow-hidden border-zinc-200 bg-white transition-all duration-300 lg:hidden",
          open ? "grid-rows-[1fr] border-t opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="min-h-0">
          <ul className="space-y-1 px-5 py-4 sm:px-8">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.href ? "location" : undefined}
                  className={cn(
                    "group flex items-center justify-between px-4 py-3 text-base font-medium transition-colors",
                    active === l.href
                      ? "bg-zinc-100 text-zinc-900"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  )}
                >
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    {l.label}
                  </span>
                  <IconArrowUpRight className="h-4 w-4 text-zinc-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900" />
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-shine flex items-center justify-center gap-2 bg-zinc-900 px-4 py-3 text-base font-semibold text-white"
              >
                Contact <IconArrowUpRight className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
