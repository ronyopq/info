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
    <section id="contact" aria-labelledby="contact-heading" className="game-section border-t border-zinc-200 py-20 sm:py-24">
      <div className="game-container mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="game-contact-panel grid gap-8 p-6 sm:p-9 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="game-overline">FINAL TRANSMISSION / CONTACT CHANNEL</p>
            <SectionHeading id="contact-heading" align="left" eyebrow="Contact · initiate connection" title={<>Let's discuss <span className="text-cyan-600 dark:text-cyan-300">working together</span></>} description="For MEAL, field research, programme coordination, humanitarian response, media and strategic communication opportunities, feel free to get in touch." />
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-500">
              <span>{profile.email}</span><span>{profile.phoneDisplay}</span><span>{profile.location}</span>
            </div>
          </div>

          <Reveal delay={100} y={10}>
            <div className="flex flex-wrap gap-2 md:max-w-[16rem]">
              <a href={emailHref} className="game-button game-button-primary"><IconMail className="h-4 w-4" /> Email <IconArrowUpRight className="h-3.5 w-3.5" /></a>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="game-button game-button-secondary"><IconMessage className="h-4 w-4" /> WhatsApp</a>
              <a href={profile.phoneHref} className="game-icon-button" aria-label="Call"><IconPhone className="h-4 w-4" /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="game-icon-button"><IconLinkedin className="h-4 w-4" /></a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
