import { usePortfolio } from "@/content/PortfolioProvider";

const LINKS = [
  { label: "Profile", href: "#about" },
  { label: "Skills", href: "#expertise" },
  { label: "Career", href: "#experience" },
  { label: "Missions", href: "#case-studies" },
  { label: "Loadout", href: "#background" },
];

export default function Footer() {
  const { content } = usePortfolio();
  const profile = content.profile;

  return (
    <footer className="game-footer border-t border-zinc-200 py-6">
      <div className="game-container mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-mono tracking-[0.12em]">© {new Date().getFullYear()} {profile.name}</p>
          <p className="mt-1 font-mono text-[9px] tracking-[0.16em]">PORTFOLIO SYSTEM // END OF TRANSMISSION</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4 gap-y-2">
          {LINKS.map((link) => <a key={link.href} href={link.href} className="transition-colors hover:text-cyan-500">{link.label}</a>)}
          <a href="#contact" className="transition-colors hover:text-cyan-500">Contact</a>
        </nav>
        <a href="#top" className="font-mono tracking-[0.12em] transition-colors hover:text-cyan-500">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
