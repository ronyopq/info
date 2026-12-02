import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Spotlight from "./Spotlight";
import { usePortfolio } from "@/content/PortfolioProvider";
import { IconArrowUpRight, IconCheck, IconClose } from "./icons";

export default function CaseStudies() {
  const { content } = usePortfolio();
  const studies = content.caseStudies;
  const [activeStudy, setActiveStudy] = useState<(typeof studies)[number] | null>(null);
  const dialogRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeStudy) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setActiveStudy(null); return; }
      if (event.key !== "Tab") return;
      const focusable = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])') ?? []).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) { event.preventDefault(); return; }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [activeStudy]);

  return (
    <section id="case-studies" aria-labelledby="case-studies-heading" className="game-section border-t border-zinc-200 py-20 sm:py-24">
      <div className="game-container mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="game-section-topline">
          <span className="game-section-code">04 / MISSION ARCHIVE</span>
          <span className="game-section-status"><i /> 04 DOCUMENTED CASE STUDIES</span>
        </div>
        <div className="mt-5">
          <SectionHeading id="case-studies-heading" eyebrow="Selected case studies · mission archive" title={<>Evidence behind <span className="text-cyan-600 dark:text-cyan-300">the experience</span></>} description="A closer look at selected assignments, responsibilities and documented work across development programming, MEAL and strategic communication." />
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {studies.map((study, index) => (
            <Reveal key={study.slug} delay={(index % 2) * 90} y={14} className="h-full">
              <Spotlight className="game-mission-card group flex h-full flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="game-overline">MISSION / {String(index + 1).padStart(2, "0")}</span>
                  <span className="game-date-chip">{study.period}</span>
                </div>
                <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-400">{study.organisation}</p>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug tracking-tight text-zinc-900 sm:text-2xl">{study.title}</h3>
                <p className="mt-3 text-xs font-semibold text-zinc-600">{study.role}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-500">{study.context}</p>

                {study.evidence.length > 0 && (
                  <div className="game-evidence-grid mt-6">
                    {study.evidence.map((item) => (
                      <div key={item.label} className="game-evidence-cell">
                        <p className="font-display text-xl font-bold text-zinc-900">{item.value}</p>
                        <p className="mt-1 text-[10px] leading-snug text-zinc-500">{item.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {study.tags.map((tag) => <span key={tag} className="game-chip">{tag}</span>)}
                </div>
                <button type="button" onClick={() => setActiveStudy(study)} className="game-mission-action mt-7">
                  Open mission briefing <IconArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>

      {activeStudy && (
        <div className="fixed inset-0 z-[230] flex items-center justify-center p-3 sm:p-6">
          <button type="button" aria-label="Close case study" onClick={() => setActiveStudy(null)} className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
          <article ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="case-study-title" className="game-briefing palette-in relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-200 bg-white/95 px-5 py-4 backdrop-blur-md sm:px-8">
              <div>
                <p className="game-overline">{activeStudy.organisation}</p>
                <p className="mt-1 text-xs text-zinc-500">{activeStudy.period} · {activeStudy.role}</p>
              </div>
              <button ref={closeButtonRef} type="button" onClick={() => setActiveStudy(null)} aria-label="Close case study" className="game-icon-button shrink-0"><IconClose className="h-4 w-4" /></button>
            </div>

            <div className="px-5 py-7 sm:px-8 sm:py-9">
              <p className="game-overline">MISSION BRIEFING / {activeStudy.slug.toUpperCase()}</p>
              <h2 id="case-study-title" className="mt-3 max-w-3xl font-display text-2xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl">{activeStudy.title}</h2>

              <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <h3 className="font-display text-base font-bold text-zinc-900">Programme context</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-500">{activeStudy.context}</p>
                  <h3 className="mt-8 font-display text-base font-bold text-zinc-900">Role & contribution</h3>
                  <ul className="mt-3 space-y-3">
                    {activeStudy.contribution.map((item) => <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-zinc-600"><IconCheck className="mt-1 h-3.5 w-3.5 shrink-0 text-cyan-500" /><span>{item}</span></li>)}
                  </ul>
                </div>
                <aside className="game-briefing-aside p-5">
                  <h3 className="font-display text-base font-bold text-zinc-900">Selected deliverables</h3>
                  <ul className="mt-4 space-y-3">
                    {activeStudy.deliverables.map((item) => <li key={item} className="border-b border-zinc-200 pb-3 text-sm leading-6 text-zinc-600 last:border-0 last:pb-0">{item}</li>)}
                  </ul>
                </aside>
              </div>

              {activeStudy.evidence.length > 0 && (
                <div className="mt-8 border-t border-zinc-200 pt-6">
                  <p className="game-overline">DOCUMENTED REACH</p>
                  <div className="game-evidence-grid mt-4">
                    {activeStudy.evidence.map((item) => <div key={item.label} className="game-evidence-cell"><p className="font-display text-2xl font-bold text-zinc-900">{item.value}</p><p className="mt-1 text-xs text-zinc-500">{item.label}</p></div>)}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6">
                <div className="flex flex-wrap gap-2">{activeStudy.tags.map((tag) => <span key={tag} className="game-chip">{tag}</span>)}</div>
                <a href={"mailto:" + content.profile.email + "?subject=" + encodeURIComponent("Discussion about: " + activeStudy.title)} className="game-button game-button-primary">
                  Discuss this work <IconArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
