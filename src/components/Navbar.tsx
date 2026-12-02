import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { usePortfolio } from "@/content/PortfolioProvider";
import { useSiteConfig } from "@/config/SiteConfigProvider";
import { useTheme } from "@/theme/ThemeProvider";
import RollText from "./RollText";
import { IconArrowUpRight, IconClose, IconMenu, IconMoon, IconSun } from "./icons";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#case-studies" },
  { label: "Background", href: "#background" },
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
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300",
        scrolled || open
          ? "border-zinc-200 bg-white/90 backdrop-blur-md"
          : "border-transparent bg-white/70 backdrop-blur-sm"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a href="#top" onClick={closeMenu} className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center bg-zinc-900 font-display text-sm font-bold text-white">
            {config.branding.monogram || content.profile.monogram}
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-semibold text-zinc-900">
              <RollText>{config.branding.shortName || content.profile.name}</RollText>
            </span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-zinc-400">
              MEAL · Media · Communication
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-4 xl:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "location" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-zinc-900",
                  active === link.href ? "text-zinc-900" : "text-zinc-500"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode(isDark ? "light" : "dark")}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={isDark}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="flex h-9 w-9 items-center justify-center border border-zinc-200 bg-white text-zinc-600 transition-colors hover:text-zinc-900"
          >
            {isDark ? <IconSun className="h-4 w-4" /> : <IconMoon className="h-4 w-4" />}
          </button>
          <a
            href="#contact"
            className="hidden items-center gap-2 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-700 sm:inline-flex"
          >
            Contact <IconArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 items-center justify-center border border-zinc-200 bg-white text-zinc-700 xl:hidden"
          >
            {open ? <IconClose className="h-4 w-4" /> : <IconMenu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "grid overflow-hidden border-zinc-200 bg-white transition-all duration-300 xl:hidden",
          open ? "grid-rows-[1fr] border-t opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="min-h-0">
          <ul className="space-y-1 px-5 py-4 sm:px-8">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={active === link.href ? "location" : undefined}
                  className={cn(
                    "flex items-center justify-between px-3 py-3 text-sm font-medium transition-colors",
                    active === link.href
                      ? "bg-zinc-100 text-zinc-900"
                      : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                  )}
                >
                  {link.label}
                  <IconArrowUpRight className="h-3.5 w-3.5 text-zinc-300" />
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 bg-zinc-900 px-4 py-3 text-sm font-semibold text-white"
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
