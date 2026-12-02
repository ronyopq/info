import {
  Children,
  Fragment,
  cloneElement,
  isValidElement,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "@/utils/cn";
import { useSiteConfig } from "@/config/SiteConfigProvider";

export type AmbientVariant = "sheen" | "breathe" | "eyebrow";

type RegistryEntry = {
  id: number;
  visible: boolean;
  readyAt: number;
  lastRanAt: number;
  intervalMs: number;
  trigger: () => void;
};

const registry = new Set<RegistryEntry>();
let nextId = 1;
let globalLastAt = 0;
let tickerId: number | null = null;

// Minimum quiet pause between ANY two periodic idle text animations
const GLOBAL_GAP_MS = 4800;

function ensureTicker() {
  if (tickerId !== null || typeof window === "undefined") return;
  tickerId = window.setInterval(() => {
    if (document.hidden) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const now = Date.now();
    if (now - globalLastAt < GLOBAL_GAP_MS) return;

    let chosen: RegistryEntry | null = null;
    let oldestWait = -1;

    registry.forEach((entry) => {
      if (!entry.visible || now < entry.readyAt) return;
      const elapsed = now - entry.lastRanAt;
      if (elapsed >= entry.intervalMs && elapsed > oldestWait) {
        oldestWait = elapsed;
        chosen = entry;
      }
    });

    if (chosen) {
      const winner = chosen as RegistryEntry;
      globalLastAt = now;
      winner.lastRanAt = now;
      winner.trigger();
    }
  }, 1800);
}

function stopTickerIfEmpty() {
  if (registry.size === 0 && tickerId !== null) {
    window.clearInterval(tickerId);
    tickerId = null;
  }
}

function wrapWords(
  node: ReactNode,
  baseDelay: number,
  counter: { index: number },
  keyPrefix = "w"
): ReactNode {
  if (node === null || node === undefined || typeof node === "boolean") {
    return node;
  }

  if (typeof node === "string" || typeof node === "number") {
    const str = String(node);
    const tokens = str.split(/(\s+)/);
    return tokens.map((token, idx) => {
      if (!token || /^\s+$/.test(token)) {
        return token;
      }
      const wIdx = counter.index++;
      const wDelay = baseDelay + Math.min(wIdx * 48, 720);
      const pDelay = Math.min(wIdx * 64, 960);
      return (
        <span key={`${keyPrefix}-${idx}`} className="word-mask">
          <span
            className="word-inner"
            style={
              {
                "--w-delay": `${wDelay}ms`,
                "--p-delay": `${pDelay}ms`,
              } as CSSProperties
            }
          >
            {token}
          </span>
        </span>
      );
    });
  }

  if (Array.isArray(node)) {
    return node.map((child, idx) => wrapWords(child, baseDelay, counter, `${keyPrefix}-${idx}`));
  }

  if (isValidElement(node)) {
    const el = node as ReactElement<{ children?: ReactNode }>;
    if (el.type === Fragment) {
      return Children.map(el.props.children, (child, idx) =>
        wrapWords(child, baseDelay, counter, `${keyPrefix}-f${idx}`)
      );
    }
    if (el.props && el.props.children !== undefined) {
      return cloneElement(
        el,
        { key: el.key ?? keyPrefix },
        wrapWords(el.props.children, baseDelay, counter, `${keyPrefix}-c`)
      );
    }
    return el;
  }

  return node;
}

type AmbientTextProps = {
  children: ReactNode;
  as?: ElementType;
  variant?: AmbientVariant;
  /** Initial load reveal delay in ms */
  delay?: number;
  className?: string;
  id?: string;
};

/**
 * Word-masked staggered editorial entrance on load, followed by a subtle
 * periodic micro-animation every ~10–25s — globally scheduled so only
 * one text block animates at a time.
 */
export default function AmbientText({
  children,
  as: Tag = "span",
  variant = "sheen",
  delay = 0,
  className,
  id,
}: AmbientTextProps) {
  const { config } = useSiteConfig();
  const enabled = config.features.ambientText !== false;
  const ref = useRef<HTMLElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  const wrapped = useMemo(() => {
    const counter = { index: 0 };
    return wrapWords(children, delay, counter);
  }, [children, delay]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!enabled) {
      setLoaded(true);
      return;
    }

    const seq = nextId++;
    // Staggered intervals across ~10s–26s so periodic motion stays organic
    const intervalMs = 10000 + ((seq * 5300) % 16000);
    let pulseTimeout = 0;

    const entry: RegistryEntry = {
      id: seq,
      visible: false,
      readyAt: Date.now() + 3800 + ((seq * 2100) % 6000),
      lastRanAt: Date.now() - Math.floor(intervalMs * 0.55),
      intervalMs,
      trigger: () => {
        setPulsing(true);
        window.clearTimeout(pulseTimeout);
        pulseTimeout = window.setTimeout(() => setPulsing(false), 2600);
      },
    };

    registry.add(entry);
    ensureTicker();

    if (!("IntersectionObserver" in window)) {
      setLoaded(true);
      entry.visible = true;
    } else {
      const obs = new IntersectionObserver(
        (entries) => {
          for (const item of entries) {
            entry.visible = item.isIntersecting;
            if (item.isIntersecting) {
              setLoaded(true);
            }
          }
        },
        { threshold: 0.25, rootMargin: "0px 0px -5% 0px" }
      );
      obs.observe(el);
      return () => {
        obs.disconnect();
        window.clearTimeout(pulseTimeout);
        registry.delete(entry);
        stopTickerIfEmpty();
      };
    }

    return () => {
      window.clearTimeout(pulseTimeout);
      registry.delete(entry);
      stopTickerIfEmpty();
    };
  }, [enabled]);

  const pulseClass =
    enabled && pulsing && loaded
      ? variant === "sheen"
        ? "ambient-pulse-sheen"
        : variant === "eyebrow"
          ? "ambient-pulse-eyebrow"
          : "ambient-pulse-breathe"
      : "";

  return (
    <Tag
      id={id}
      ref={ref}
      className={cn("ambient-text", loaded && "ambient-text-ready", pulseClass, className)}
    >
      {wrapped}
    </Tag>
  );
}
