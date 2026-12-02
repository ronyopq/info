import { useEffect, useMemo, useRef, useState } from "react";
import { MODES, useTheme } from "@/theme/ThemeProvider";
import { RESUME_URL } from "@/constants";
import { cn } from "@/utils/cn";
import { usePortfolio } from "@/content/PortfolioProvider";
import { copyText } from "./Toaster";
import { downloadVCard, printProfile, shareProfile } from "./ProfileActions";
import {
  IconCopy,
  IconDownload,
  IconFeather,
  IconHash,
  IconLinkedin,
  IconMessage,
  IconMoon,
  IconPhone,
  IconPrinter,
  IconSearch,
  IconShare,
  IconSparkles,
  IconSun,
  type IconProps,
} from "./icons";

type Item = {
  id: string;
  group: "Navigate" | "Appearance" | "Actions";
  label: string;
  hint?: string;
  icon: (p: IconProps) => React.JSX.Element;
  run: () => void;
};

export const OPEN_PALETTE = "rs-open-palette";
export const openPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE));

const SECTIONS: [string, string][] = [
  ["Home", "#top"],
  ["Core expertise", "#expertise"],
  ["Selected programmes", "#programmes"],
  ["Selected case studies", "#case-studies"],
  ["Selected work & deliverables", "#selected-work"],
  ["Insights & stories", "#insights"],
  ["Professional experience", "#experience"],
  ["Working approach", "#approach"],
  ["Tools & themes", "#tools"],
  ["Education", "#education"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
];

const MODE_ICONS = { light: IconSun, paper: IconFeather, dark: IconMoon, midnight: IconSparkles };

function isTyping(el: EventTarget | null) {
  const t = el as HTMLElement | null;
  return !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
}

export default function CommandPalette() {
  const { mode, setMode, cycle } = useTheme();
  const { content, cvUrl } = usePortfolio();
  const profile = content.profile;
  const whatsappHref = `https://wa.me/${profile.whatsappNumber}`;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const items: Item[] = useMemo(
    () => [
      ...SECTIONS.map(([label, href]) => ({
        id: `nav-${href}`,
        group: "Navigate" as const,
        label: `Go to ${label}`,
        hint: href,
        icon: IconHash,
        run: () => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }),
      })),
      ...MODES.map((m) => ({
        id: `mode-${m.id}`,
        group: "Appearance" as const,
        label: `${m.label} mode`,
        hint: m.id === mode ? "current" : m.hint,
        icon: MODE_ICONS[m.id],
        run: () => setMode(m.id),
      })),
      {
        id: "copy",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        icon: IconCopy,
        run: () => copyText(profile.email, "Email copied — thank you!"),
      },
      {
        id: "cv",
        group: "Actions",
        label: "Download CV",
        hint: "PDF",
        icon: IconDownload,
        run: () => {
          const a = document.createElement("a");
          a.href = cvUrl || RESUME_URL;
          a.download = "nure-alam-siddiqi-cv.pdf";
          a.click();
        },
      },
      {
        id: "vcard",
        group: "Actions",
        label: "Save contact card",
        hint: "vCard",
        icon: IconDownload,
        run: () => downloadVCard(profile),
      },
      {
        id: "share",
        group: "Actions",
        label: "Share profile",
        hint: "Native share or copy link",
        icon: IconShare,
        run: shareProfile,
      },
      {
        id: "print",
        group: "Actions",
        label: "Print profile",
        hint: "Print-friendly layout",
        icon: IconPrinter,
        run: printProfile,
      },
      {
        id: "call",
        group: "Actions",
        label: "Call phone",
        hint: profile.phoneDisplay,
        icon: IconPhone,
        run: () => {
          window.location.href = profile.phoneHref;
        },
      },
      {
        id: "whatsapp",
        group: "Actions",
        label: "Open WhatsApp",
        hint: "Direct message",
        icon: IconMessage,
        run: () => window.open(whatsappHref, "_blank", "noopener"),
      },
      {
        id: "linkedin",
        group: "Actions",
        label: "Open LinkedIn",
        hint: "in/ronysiddiqi",
        icon: IconLinkedin,
        run: () => window.open(profile.linkedin, "_blank", "noopener"),
      },
    ],
    [mode, setMode, profile, cvUrl, whatsappHref]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => `${item.label} ${item.hint ?? ""} ${item.group}`.toLowerCase().includes(q));
  }, [items, query]);

  const close = () => {
    setOpen(false);
    lastFocus.current?.focus?.();
  };

  const run = (item: Item | undefined) => {
    if (!item) return;
    close();
    window.setTimeout(item.run, 60);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        lastFocus.current = document.activeElement as HTMLElement;
        setOpen((value) => !value);
        return;
      }
      if (isTyping(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "/" && !open) {
        e.preventDefault();
        lastFocus.current = document.activeElement as HTMLElement;
        setOpen(true);
      } else if (e.key.toLowerCase() === "t" && !open) {
        cycle();
      }
    };
    const onOpen = () => {
      lastFocus.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE, onOpen);
    };
  }, [open, cycle]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  if (!open) return null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      const focusable = Array.from(
        e.currentTarget.querySelectorAll<HTMLElement>(
          'input:not([disabled]):not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), a[href]:not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) {
        e.preventDefault();
        return;
      }
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(filtered[active]);
    }
  };

  let lastGroup = "";

  return (
    <div className="fixed inset-0 z-[260] flex items-start justify-center px-4 pt-[14vh]" onKeyDown={onKeyDown}>
      <button type="button" aria-label="Close command menu" tabIndex={-1} onClick={close} className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      <div role="dialog" aria-modal="true" aria-label="Command menu" className="palette-in relative w-full max-w-lg border border-zinc-300 bg-white">
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4">
          <IconSearch className="h-4 w-4 text-zinc-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search…"
            aria-label="Search commands"
            aria-controls="palette-list"
            aria-activedescendant={filtered[active] ? `pal-${filtered[active].id}` : undefined}
            className="h-14 flex-1 bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
          />
          <kbd className="border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">esc</kbd>
        </div>

        <ul id="palette-list" role="listbox" aria-label="Commands" className="max-h-[50vh] overflow-y-auto py-2">
          {filtered.length === 0 && <li className="px-4 py-8 text-center font-mono text-xs text-zinc-400">No results for “{query}”</li>}
          {filtered.map((item, i) => {
            const header = item.group !== lastGroup;
            lastGroup = item.group;
            return (
              <li key={item.id} role="presentation">
                {header && (
                  <p className="px-4 pb-1 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">{item.group}</p>
                )}
                <div
                  id={`pal-${item.id}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(item)}
                  className={cn("mx-2 flex cursor-pointer items-center gap-3 px-3 py-2.5 text-sm transition-colors", i === active ? "bg-zinc-900 text-white" : "text-zinc-700")}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {item.hint && <span className="truncate font-mono text-[10px] text-zinc-400">{item.hint}</span>}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between gap-3 border-t border-zinc-200 px-4 py-2.5 font-mono text-[10px] text-zinc-400">
          <span>↑↓ navigate · ↵ select</span>
          <span>T = cycle theme · / = open</span>
        </div>
      </div>
    </div>
  );
}
