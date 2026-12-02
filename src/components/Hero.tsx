import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import { usePortfolio } from "@/content/PortfolioProvider";
import { RESUME_URL } from "@/constants";
import { IconArrowRight, IconDownload, IconMapPin, IconBolt, IconShieldCheck } from "./icons";

export default function Hero() {
  const { content, cvUrl } = usePortfolio();
  const profile = content.profile;
  const current = profile.current;

  return (
    <section
      id="top"
      className="game-hero relative overflow-hidden border-b border-zinc-200 pt-28 pb-16 sm:pt-36 sm:pb-20"
    >
      <div aria-hidden className="game-hero-grid pointer-events-none absolute inset-0" />
      <div className="game-hero-glow pointer-events-none absolute inset-0" />

      <div className="game-container relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal y={12}>
          <div className="game-kicker">
            <span className="game-live-dot" />
            <span>PORTFOLIO SYSTEM</span>
            <span className="game-kicker-divider">/</span>
            <span>PLAYER PROFILE 001</span>
            <span className="ml-auto hidden sm:inline">BUILD 2026.12</span>
          </div>
        </Reveal>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div>
            <Reveal delay={80} y={16}>
              <p className="game-overline">DEVELOPMENT SECTOR · BANGLADESH</p>
              <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl">
                <AmbientText variant="sheen">{profile.name}</AmbientText>
              </h1>
              <div className="game-role-strip mt-5">
                <span className="game-role-label">SPECIALISATION</span>
                <span>MEAL</span>
                <i />
                <span>MEDIA</span>
                <i />
                <span>STRATEGIC COMMUNICATION</span>
              </div>
              <p className="mt-7 max-w-3xl text-base leading-8 text-zinc-600 sm:text-lg">
                {profile.summary}
              </p>
            </Reveal>

            <Reveal delay={180} y={12}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#contact" className="game-button game-button-primary">
                  Initiate contact <IconArrowRight className="h-4 w-4" />
                </a>
                <a href={cvUrl || RESUME_URL} download className="game-button game-button-secondary">
                  <IconDownload className="h-4 w-4" /> Download CV
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-2"><IconMapPin className="h-3.5 w-3.5 text-cyan-500" /> {profile.location}</span>
                <span className="inline-flex items-center gap-2"><IconShieldCheck className="h-3.5 w-3.5 text-cyan-500" /> {profile.languages}</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} y={18}>
            <aside className="game-player-card relative mx-auto w-full max-w-md">
              <div className="game-panel-corners" aria-hidden />
              <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
                <span className="game-panel-label">PLAYER DATA</span>
                <span className="game-status"><span /> PROFILE ACTIVE</span>
              </div>

              <div className="px-5 pb-5 pt-7 sm:px-7">
                <div className="flex items-center gap-5">
                  <div className="game-avatar-orbit" aria-hidden="true">
                    <span className="game-avatar-ring game-avatar-ring-one" />
                    <span className="game-avatar-ring game-avatar-ring-two" />
                    <span className="game-avatar-core">{profile.monogram}</span>
                    <span className="game-avatar-crosshair">+</span>
                  </div>
                  <div className="min-w-0">
                    <p className="game-overline">PLAYER / 001</p>
                    <h2 className="mt-2 font-display text-xl font-bold text-zinc-900">{profile.name}</h2>
                    <p className="mt-1 text-xs text-zinc-500">MEAL PROFESSIONAL</p>
                    <div className="mt-3 inline-flex items-center gap-2 border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-cyan-600 dark:text-cyan-300">
                      <IconBolt className="h-3 w-3" /> FIELD · MEDIA · PROGRAMMES
                    </div>
                  </div>
                </div>

                <div className="mt-7 border-t border-zinc-200 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="game-panel-label">ACTIVE ASSIGNMENT</span>
                    <span className="font-mono text-[9px] text-cyan-600 dark:text-cyan-300">CURRENT</span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold leading-snug text-zinc-900">{current.role}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{current.organization}</p>
                  <p className="mt-2 font-mono text-[10px] text-zinc-400">{current.project} · {current.date}</p>
                </div>

                <div className="mt-6 border-t border-zinc-200 pt-5">
                  <p className="game-panel-label">CORE SKILL LOADOUT</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {profile.focusAreas.slice(0, 5).map((skill) => (
                      <span key={skill} className="game-chip">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="game-card-footer">
                <span>NOAKHALI, BD</span>
                <span>PROFILE SYNCED</span>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
