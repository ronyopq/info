import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import RollText from "./RollText";
import Spotlight from "./Spotlight";
import Magnetic from "./Magnetic";
import ProfileActions from "./ProfileActions";
import { copyText } from "./Toaster";
import { usePortfolio } from "@/content/PortfolioProvider";
import { RESUME_URL } from "@/constants";
import {
  IconCopy,
  IconDownload,
  IconLinkedin,
  IconMail,
  IconMapPin,
  IconMessage,
  IconPhone,
} from "./icons";

export default function Cta() {
  const { content, cvUrl } = usePortfolio();
  const profile = content.profile;
  const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent("Professional discussion — " + profile.name)}`;
  const whatsappHref = `https://wa.me/${profile.whatsappNumber}`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative border-t border-zinc-200 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <Reveal y={18}>
          <Spotlight className="relative overflow-hidden border-2 border-zinc-900 bg-white px-6 py-16 text-center sm:px-12 sm:py-20">
            <span aria-hidden className="absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-zinc-900" />
            <span aria-hidden className="absolute -right-px -top-px h-4 w-4 border-r-2 border-t-2 border-zinc-900" />
            <span aria-hidden className="absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-zinc-900" />
            <span aria-hidden className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-zinc-900" />

            <span className="mx-auto flex h-14 w-14 items-center justify-center bg-zinc-900 font-display text-lg font-bold text-white">{profile.monogram}</span>
            <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-400"><AmbientText variant="eyebrow">Professional contact</AmbientText></p>
            <h2 id="contact-heading" className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl sm:leading-[1.12]">
              <AmbientText variant="sheen" delay={120}>Let's discuss your <span className="text-zinc-400">programme or communication needs</span></AmbientText>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-500 sm:text-lg">
              <AmbientText variant="breathe" delay={240}>For MEAL, field research, programme coordination, humanitarian response, media or strategic communication opportunities, please get in touch directly.</AmbientText>
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Magnetic strength={0.16}>
                <a href={emailHref} className="btn-shine group inline-flex items-center gap-2.5 bg-zinc-900 px-8 py-4 text-sm font-semibold text-white hover:bg-zinc-800">
                  <IconMail className="h-4 w-4" /><RollText className="[&_.hover-roll-clone]:!text-white">{profile.email}</RollText>
                </a>
              </Magnetic>
              <button type="button" onClick={() => copyText(profile.email, "Email copied — thank you!")} aria-label="Copy email address" title="Copy email" className="hover-curtain-up inline-flex h-[52px] w-[52px] items-center justify-center border border-zinc-300 bg-white text-zinc-600"><IconCopy className="h-4 w-4" /></button>
              <Magnetic strength={0.16}>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="hover-curtain inline-flex items-center gap-2.5 border border-zinc-300 bg-white px-7 py-4 text-sm font-semibold text-zinc-800"><IconMessage className="h-4 w-4 text-zinc-400 transition-colors" /><span>WhatsApp</span></a>
              </Magnetic>
              <a href={cvUrl || RESUME_URL} download className="hover-curtain inline-flex items-center gap-2.5 border border-zinc-300 bg-white px-7 py-4 text-sm font-semibold text-zinc-800"><IconDownload className="h-4 w-4 text-zinc-400 transition-colors" /><span>Download CV</span></a>
            </div>

            <div className="mx-auto mt-10 grid max-w-3xl gap-px border border-zinc-200 bg-zinc-200 text-left sm:grid-cols-2">
              <a href={profile.phoneHref} className="group flex items-center gap-3 bg-white p-4 transition-colors hover:bg-zinc-50">
                <IconPhone className="h-4 w-4 shrink-0 text-zinc-900" /><span><span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400">Phone</span><span className="mt-0.5 block text-sm font-medium text-zinc-800">{profile.phoneDisplay}</span></span>
              </a>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="group flex items-center gap-3 bg-white p-4 transition-colors hover:bg-zinc-50">
                <IconMessage className="h-4 w-4 shrink-0 text-zinc-900" /><span><span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400">WhatsApp</span><span className="mt-0.5 block text-sm font-medium text-zinc-800">{profile.whatsappDisplay}</span></span>
              </a>
              <span className="flex items-center gap-3 bg-white p-4">
                <IconMapPin className="h-4 w-4 shrink-0 text-zinc-900" /><span><span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400">Location</span><span className="mt-0.5 block text-sm font-medium text-zinc-800">{profile.location}</span></span>
              </span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="group flex items-center gap-3 bg-white p-4 transition-colors hover:bg-zinc-50">
                <IconLinkedin className="h-4 w-4 shrink-0 text-zinc-900" /><span><span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400">LinkedIn</span><span className="mt-0.5 block text-sm font-medium text-zinc-800">View professional profile</span></span>
              </a>
            </div>

            <div className="mt-7 border-t border-zinc-200 pt-6"><ProfileActions /></div>
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
}
