import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { usePortfolio } from "@/content/PortfolioProvider";
import { useSiteConfig } from "@/config/SiteConfigProvider";
import { useTheme } from "@/theme/ThemeProvider";
import RollText from "./RollText";
import { IconArrowUpRight, IconClose, IconMenu, IconMoon, IconSun } from "./icons";

const LINKS = [
  { label: "Profile", href: "#about" },
  { label: "Skills", href: "#expertise" },
  { label: "Career", href: "#experience" },
  { label: "Missions", href: "#case-studies" },
  { label: "Loadout", href: "#background" },
];

export default function Navbar() {
  const { content } = usePortfolio();
  const { config } = useSiteConfig();
  const { mode, setMode } = useTheme();
  const isDark = mode === "dark" || mode === "midnight";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = LINKS.map((link) => document.querySelector(link.href)).filter(Boolean) as Element[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-42% 0px -52% 0px" }
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={cn("game-nav fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300", scrolled || open ? "is-scrolled" : "")}>
      <nav aria-label="Primary" className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" onClick={closeMenu} className="flex min-w-0 items-center gap-3">
          <span className="game-brand-mark">{config.branding.monogram || content.profile.monogram}</span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-sm font-bold text-zinc-900">
              <RollText>{config.branding.shortName || content.profile.name}</RollText>
            </span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400">PORTFOLIO / PLAYER 001</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {LINKS.map((link, index) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "location" : undefined}
                className={cn("game-nav-link", active === link.href && "is-active")}
              >
                <span className="game-nav-index">0{index + 1}</span>{link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setMode(isDark ? "light" : "midnight")}
            aria-label={isDark ? "Switch to light theme" : "Switch to game theme"}
            aria-pressed={isDark}
            title={isDark ? "Switch to light theme" : "Switch to game theme"}
            className="game-icon-button"
          >
            {isDark ? <IconSun className="h-4 w-4" /> : <IconMoon className="h-4 w-4" />}
          </button>
          <a href="#contact" className="game-nav-contact hidden sm:inline-flex">
            Contact <IconArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="game-icon-button xl:hidden"
          >
            {open ? <IconClose className="h-4 w-4" /> : <IconMenu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" inert={!open} className={cn("game-mobile-menu grid overflow-hidden transition-all duration-300 xl:hidden", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
        <div className="min-h-0">
          <ul className="space-y-1 px-5 py-4 sm:px-8">
            {LINKS.map((link, index) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu} aria-current={active === link.href ? "location" : undefined} className={cn("game-mobile-link", active === link.href && "is-active")}>
                  <span><span className="game-nav-index">0{index + 1}</span>{link.label}</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
            <li className="pt-2"><a href="#contact" onClick={closeMenu} className="game-nav-contact flex justify-center">Contact <IconArrowUpRight className="h-3.5 w-3.5" /></a></li>
          </ul>
        </div>
      </div>
    </header>
  );
}
