import { createContext, useContext, type ReactNode } from "react";
import defaultContent from "./default-content.json";
import { RESUME_URL } from "@/constants";

export type PortfolioContent = typeof defaultContent;
export type PortfolioPost = (typeof defaultContent.posts)[number];

type PortfolioState = {
  content: PortfolioContent;
  cvUrl: string;
};

const DEFAULT_STATE: PortfolioState = {
  content: defaultContent,
  cvUrl: RESUME_URL,
};

const PortfolioContext = createContext<PortfolioState | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  return <PortfolioContext.Provider value={DEFAULT_STATE}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return context;
}
