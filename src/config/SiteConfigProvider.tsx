import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";

export type SiteConfig = {
  features: Record<string, boolean>;
  visibility: Record<string, boolean>;
  theme: { defaultMode: "light" | "paper" | "dark" | "midnight"; allowVisitorTheme: boolean; density: string; contentWidth: string; showGrid: boolean };
  branding: { monogram: string; shortName: string; tagline: string; footerNote: string };
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  features: { hero3d: true, ambientText: true, pullCord: false, backToTop: true, commandPalette: true, shareButtons: true, insights: true, publicContact: true, publicAnalytics: false },
  visibility: { impact: true, expertise: true, programmes: true, caseStudies: true, selectedWork: true, insights: true, experience: true, approach: true, tools: true, education: true, faqs: true, contact: true },
  theme: { defaultMode: "midnight", allowVisitorTheme: true, density: "comfortable", contentWidth: "wide", showGrid: true },
  branding: { monogram: "NA", shortName: "Nure Alam", tagline: "MEAL · Media · Strategic Communication", footerNote: "Evidence · Voice · Action" },
};

type ContextValue = { config: SiteConfig };
const ConfigContext = createContext<ContextValue | null>(null);

export function SiteConfigProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const config = DEFAULT_SITE_CONFIG;
    document.documentElement.dataset.density = config.theme.density;
    document.documentElement.dataset.contentWidth = config.theme.contentWidth;
    document.documentElement.dataset.showGrid = String(config.theme.showGrid);
    if (!config.theme.allowVisitorTheme) {
      document.documentElement.dataset.theme = config.theme.defaultMode;
    } else {
      // index.html has already selected the saved or system-preferred theme.
      // Keep that value in sync with ThemeProvider instead of overwriting it
      // with the configured default during hydration.
      const currentMode = document.documentElement.dataset.theme;
      const validModes = ["light", "paper", "dark", "midnight"];
      if (!validModes.includes(currentMode ?? "")) {
        try {
          const savedMode = localStorage.getItem("rs-theme");
          document.documentElement.dataset.theme =
            savedMode && validModes.includes(savedMode) ? savedMode : config.theme.defaultMode;
        } catch {
          document.documentElement.dataset.theme = config.theme.defaultMode;
        }
      }
    }
  }, []);

  const value = useMemo(() => ({ config: DEFAULT_SITE_CONFIG }), []);
  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>;
}

export function useSiteConfig() {
  const context = useContext(ConfigContext);
  if (!context) throw new Error("useSiteConfig must be used inside SiteConfigProvider");
  return context;
}
