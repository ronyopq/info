import AmbientText from "./AmbientText";
import RollText from "./RollText";
import { usePortfolio } from "@/content/PortfolioProvider";
import { useSiteConfig } from "@/config/SiteConfigProvider";
import { RESUME_URL } from "@/constants";
import { IconArrowUp, IconLinkedin, IconMail, IconMapPin, IconMessage, IconPhone } from "./icons";

const NAV = [
  { label: "Expertise", href: "#expertise" },
  { label: "Programmes", href: "#programmes" },
  { label: "Insights", href: "#insights" },
  { label: "Experience", href: "#experience" },
  { label: "Approach", href: "#approach" },
  { label: "Tools", href: "#tools" },
  { label: "Education", href: "#education" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const EXPERTISE = [
  "Monitoring, Evaluation & Learning",
  "Media & Strategic Communication",
  "Programme & Partnership Delivery",
  "Field Research & Data",
  "Humanitarian Response",
];

export default function Footer() {
  const { content, cvUrl } = usePortfolio();
  const { config } = useSiteConfig();
  const profile = content.profile;
  const emailHref = `mailto:${profile.email}`;
  const whatsappHref = `https://wa.me/${profile.whatsappNumber}`;
  const socialButtons = [
    { label: "LinkedIn profile", href: profile.linkedin, Icon: IconLinkedin, external: true },
    { label: "WhatsApp", href: whatsappHref, Icon: IconMessage, external: true },
    { label: `Call ${profile.phoneDisplay}`, href: profile.phoneHref, Icon: IconPhone, external: false },
    { label: `Email ${profile.name}`, href: emailHref, Icon: IconMail, external: false },
  ];

  return (
    <footer className="relative z-10 border-t border-zinc-200 py-14">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#top" className="group inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center bg-zinc-900 font-display text-sm font-bold text-white">{profile.monogram}</span>
              <span className="leading-tight">
                <span className="block font-display text-[15px] font-semibold text-zinc-900"><RollText>{profile.name}</RollText></span>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">MEAL · Media · Communication</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500"><AmbientText variant="breathe">Development-sector professional connecting field evidence, strategic communication and accountable programme delivery.</AmbientText></p>
            <div className="mt-5 flex gap-2">
              {socialButtons.map(({ label, href, Icon, external }) => (
                <a key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} aria-label={label} className="hover-curtain-up flex h-9 w-9 items-center justify-center border border-zinc-200 text-zinc-500"><Icon className="h-4 w-4" /></a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400"><AmbientText variant="eyebrow">Navigate</AmbientText></h3>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}><a href={item.href} className="group relative inline-flex text-sm text-zinc-500 transition-colors hover:text-zinc-900"><RollText>{item.label}</RollText><span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-zinc-900 transition-transform duration-300 group-hover:scale-x-100" /></a></li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400"><AmbientText variant="eyebrow">Expertise</AmbientText></h3>
            <ul className="mt-4 space-y-2.5">
              {EXPERTISE.map((item) => <li key={item} className="cursor-default text-sm leading-relaxed text-zinc-500 transition-all duration-300 hover:translate-x-1 hover:text-zinc-900">{item}</li>)}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400"><AmbientText variant="eyebrow">Contact</AmbientText></h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-500">
              <li><a href={emailHref} className="group relative inline-flex font-mono text-[13px] transition-colors hover:text-zinc-900"><RollText>{profile.email}</RollText><span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-zinc-900 transition-transform duration-300 group-hover:scale-x-100" /></a></li>
              <li><a href={profile.phoneHref} className="font-mono text-[13px] transition-colors hover:text-zinc-900">{profile.phoneDisplay}</a></li>
              <li className="flex items-center gap-2"><IconMapPin className="h-4 w-4 text-zinc-400" />{profile.location}</li>
              <li><a href={cvUrl || RESUME_URL} download className="group relative inline-flex transition-colors hover:text-zinc-900"><RollText>Download CV (PDF)</RollText><span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-zinc-900 transition-transform duration-300 group-hover:scale-x-100" /></a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 sm:flex-row">
          <p className="font-mono text-[11px] text-zinc-400">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-zinc-400">{config.branding.footerNote}</p>
          <a href="#top" className="hover-curtain group inline-flex items-center gap-2 border border-zinc-200 px-4 py-2 font-mono text-[11px] font-semibold text-zinc-500"><span>Back to top</span><IconArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" /></a>
        </div>
      </div>
    </footer>
  );
}
