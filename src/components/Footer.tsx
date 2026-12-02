import { usePortfolio } from "@/content/PortfolioProvider";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#case-studies" },
  { label: "Background", href: "#background" },
];

export default function Footer() {
  const { content } = usePortfolio();
  const profile = content.profile;

  return (
    <footer className="border-t border-zinc-200 py-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-4 gap-y-2">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-zinc-900">
              {link.label}
            </a>
          ))}
          <a href="#contact" className="transition-colors hover:text-zinc-900">Contact</a>
        </nav>
        <a href="#top" className="transition-colors hover:text-zinc-900">Back to top ↑</a>
      </div>
    </footer>
  );
}
