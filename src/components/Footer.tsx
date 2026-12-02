import { usePortfolio } from "@/content/PortfolioProvider";

export default function Footer() {
  const { content } = usePortfolio();
  const profile = content.profile;

  return (
    <footer className="border-t border-zinc-200 py-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-5 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top" className="transition-colors hover:text-zinc-900">Back to top ↑</a>
      </div>
    </footer>
  );
}
