import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "@/content/PortfolioProvider";
import { RESUME_URL } from "@/constants";
import { IconDownload, IconArrowUpRight } from "./icons";

export default function Benefits() {
  const { content, cvUrl } = usePortfolio();
  const experience = content.experience ?? [];

  return (
    <section id="experience" aria-labelledby="experience-heading" className="game-section border-t border-zinc-200 py-20 sm:py-24">
      <div className="game-container mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="game-section-topline">
          <span className="game-section-code">03 / CAREER LOG</span>
          <span className="game-section-status"><i /> 05 PROFESSIONAL MISSIONS</span>
        </div>

        <div className="mt-5 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading id="experience-heading" align="left" eyebrow="Career history · mission log" title={<>A decade across <span className="text-cyan-600 dark:text-cyan-300">field, media and brand</span></>} description="Five roles spanning development programming, MEAL, strategic communication, humanitarian response and brand management." />
            <Reveal delay={150} y={12}>
              <a href={cvUrl || RESUME_URL} download className="game-button game-button-primary mt-7">
                <IconDownload className="h-4 w-4" /> Download full CV
              </a>
            </Reveal>
            <p className="mt-5 max-w-xs font-mono text-[10px] leading-6 text-zinc-400">CAREER ARCHIVE // PROFESSIONAL HISTORY AND RESPONSIBILITIES</p>
          </div>

          <ol className="game-quest-list">
            {experience.map((item, index) => (
              <Reveal key={item.num ?? item.organization} delay={index * 60} y={10}>
                <li className="game-quest-item">
                  <div className="game-quest-marker"><span>{item.num}</span></div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                      <div className="max-w-2xl">
                        <p className="game-overline">{item.organization}</p>
                        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-zinc-900 sm:text-xl">{item.role}</h3>
                      </div>
                      <span className="game-date-chip">{item.date}</span>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex gap-3 text-sm leading-relaxed text-zinc-500">
                          <span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 border border-cyan-500" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex items-center justify-between border-t border-zinc-200 pt-3">
                      <span className="font-mono text-[9px] tracking-[0.14em] text-zinc-400">MISSION {item.num} / COMPLETED RECORD</span>
                      <IconArrowUpRight className="h-3.5 w-3.5 text-cyan-500" />
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
