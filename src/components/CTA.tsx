import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "@/content/PortfolioProvider";
import { IconArrowUpRight, IconLinkedin, IconMail, IconMessage, IconPhone } from "./icons";

export default function Cta() {
  const { content } = usePortfolio();
  const profile = content.profile;
  const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent("Professional discussion — " + profile.name)}`;
  const whatsappHref = `https://wa.me/${profile.whatsappNumber}`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-zinc-200 py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <SectionHeading
            id="contact-heading"
            align="left"
            eyebrow="Contact"
            title={<>Let's discuss <span className="text-zinc-400">working together</span></>}
            description="For MEAL, field research, programme coordination, humanitarian response, media and strategic communication opportunities, feel free to get in touch."
          />
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-500">
            <span>{profile.email}</span>
            <span>{profile.phoneDisplay}</span>
            <span>{profile.location}</span>
          </div>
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
              href={profile.phoneHref}
              className="inline-flex h-11 w-11 items-center justify-center border border-zinc-300 bg-white text-zinc-600 transition-colors hover:border-zinc-900 hover:text-zinc-900"
              aria-label="Call"
            >
              <IconPhone className="h-4 w-4" />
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
