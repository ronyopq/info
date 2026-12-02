import Reveal from "./Reveal";
import { usePortfolio } from "@/content/PortfolioProvider";
import { RESUME_URL } from "@/constants";
import { IconArrowUpRight, IconDownload, IconMapPin } from "./icons";

export default function RecruiterSnapshot() {
  const { content, cvUrl } = usePortfolio();
  const profile = content.profile;
  const current = profile.current;
  const experience = profile.stats[0];
  const districts = profile.stats[1];
  const schools = profile.stats[2];
  const metrics = [experience, districts, schools];

  return (
    <section id="about" aria-labelledby="about-heading" className="game-section game-overview-section border-b border-zinc-200 py-12 sm:py-16">
      <div className="game-container mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal y={12}>
          <div className="game-section-topline">
            <span className="game-section-code">01 / PLAYER INTEL</span>
            <span className="game-section-status"><i /> VERIFIED PROFILE DATA</span>
          </div>
          <div className="mt-5 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="game-overline">PROFILE OVERVIEW</p>
              <h2 id="about-heading" className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                Experience, reach & current focus
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600">
                Currently working as <strong className="font-semibold text-zinc-900">{current.role}</strong> at {current.organization}, supporting the {current.project}.
              </p>
              <p className="mt-2 font-mono text-[10px] text-zinc-400">{current.date}</p>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-zinc-500">
                <IconMapPin className="h-3.5 w-3.5 text-cyan-500" /> {profile.location} <span>·</span> {profile.languages}
              </div>
            </div>

            <div className="game-metrics-grid">
              {metrics.map((item, index) => (
                <div key={item.label} className="game-metric-card">
                  <span className="game-metric-index">0{index + 1}</span>
                  <p className="game-metric-value">{item.value}{item.suffix}</p>
                  <p className="game-metric-label">{item.label}</p>
                </div>
              ))}
              <div className="game-metric-card game-metric-language">
                <span className="game-metric-index">04</span>
                <p className="game-metric-value game-language-value">EN / বাংলা</p>
                <p className="game-metric-label">Working languages</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} y={10}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5">
            <div className="flex flex-wrap gap-2">
              <span className="game-chip">MEAL systems</span>
              <span className="game-chip">Field research</span>
              <span className="game-chip">Strategic communication</span>
              <span className="game-chip">Programme delivery</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#expertise" className="game-text-link">Explore skill tree <IconArrowUpRight className="h-3.5 w-3.5" /></a>
              <a href={cvUrl || RESUME_URL} download className="game-text-link"><IconDownload className="h-3.5 w-3.5" /> Download CV</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
