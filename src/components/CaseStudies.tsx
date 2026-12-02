import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "@/content/PortfolioProvider";

export default function CaseStudies() {
  const { content } = usePortfolio();
  const studies = (content.caseStudies ?? []).slice(0, 3);

  return (
    <section id="work" aria-labelledby="work-heading" className="border-b border-zinc-200 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <SectionHeading
          id="work-heading"
          align="left"
          eyebrow="Selected work"
          title={<>A few examples of <span className="text-zinc-400">my work</span></>}
          description="Selected assignments across field programmes, MEAL and strategic communication."
        />

        <div className="mt-9 divide-y divide-zinc-200 border-y border-zinc-200">
          {studies.map((study, index) => (
            <Reveal key={study.slug} delay={index * 70} y={10}>
              <article className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:gap-8">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    {study.organisation}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-zinc-900 sm:text-lg">
                    {study.title}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-500">
                    {study.context}
                  </p>
                </div>
                <span className="font-mono text-[10px] text-zinc-400 sm:pt-1">{study.period}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
