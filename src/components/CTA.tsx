import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "@/content/PortfolioProvider";
import { IconArrowUpRight, IconLinkedin, IconMail, IconMessage } from "./icons";

export default function Cta() {
  const { content } = usePortfolio();
  const profile = content.profile;
  const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent("Professional discussion — " + profile.name)}`;
  const whatsappHref = `https://wa.me/${profile.whatsappNumber}`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-5xl gap-8 px-5 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <SectionHeading
            id="contact-heading"
            align="left"
            eyebrow="Contact"
            title={<>Let's keep in <span className="text-zinc-400">touch</span></>}
            description="For professional opportunities or collaboration, feel free to get in touch."
          />
          <p className="mt-5 text-sm text-zinc-500">{profile.email} <span aria-hidden>·</span> {profile.location}</p>
        </div>

        <Reveal delay={100} y={10}>
          <div className="flex flex-wrap gap-2">
            <a
              href={emailHref}
              className="inline-flex items-center gap-2 bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700"
            >
              <IconMail className="h-4 w-4" /> Email <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              <IconMessage className="h-4 w-4" /> WhatsApp
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center border border-zinc-300 bg-white text-zinc-600 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              <IconLinkedin className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
