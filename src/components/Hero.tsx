import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import { usePortfolio } from "@/content/PortfolioProvider";
import { RESUME_URL } from "@/constants";
import { IconArrowRight, IconDownload, IconMapPin } from "./icons";

export default function Hero() {
  const { content, cvUrl } = usePortfolio();
  const profile = content.profile;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200 pt-32 pb-20 sm:pt-40 sm:pb-24"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]" />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal y={12}>
          <p className="flex items-center gap-2 font-mono text-xs text-zinc-400">
            <IconMapPin className="h-3.5 w-3.5 text-zinc-700" />
            {profile.location} <span aria-hidden>·</span> {profile.languages}
          </p>
        </Reveal>

        <Reveal delay={100} y={16}>
          <h1 className="mt-7 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl">
            <AmbientText variant="sheen">{profile.name}</AmbientText>
          </h1>
          <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400 sm:text-sm">
            MEAL · Media · Strategic Communication
          </p>
          <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
            {profile.summary}
          </p>
        </Reveal>

        <Reveal delay={200} y={14}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700"
            >
              Get in touch <IconArrowRight className="h-4 w-4" />
            </a>
            <a
              href={cvUrl || RESUME_URL}
              download
              className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              <IconDownload className="h-4 w-4" /> Download CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
