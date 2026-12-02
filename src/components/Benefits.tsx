import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "@/content/PortfolioProvider";
import { RESUME_URL } from "@/constants";
import { IconDownload } from "./icons";

export default function Benefits() {
  const { content, cvUrl } = usePortfolio();
  const experience = content.experience ?? [];

  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative border-t border-zinc-200 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="experience-heading"
              align="left"
              eyebrow="Professional experience"
              title={<>A decade across <span className="text-zinc-400">field, media and brand</span></>}
              description="Five roles spanning development programming, MEAL, strategic communication, humanitarian response and brand management."
            />
            <Reveal delay={150} y={12}>
              <a
                href={cvUrl || RESUME_URL}
                download
                className="mt-7 inline-flex items-center gap-2 bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700"
              >
                <IconDownload className="h-4 w-4" /> Download full CV
              </a>
            </Reveal>
          </div>

          <ol className="divide-y divide-zinc-200 border-y border-zinc-200">
            {experience.map((item, index) => (
              <Reveal key={item.num ?? item.organization} delay={index * 60} y={10}>
                <li className="py-6 sm:py-7">
                  <div className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-zinc-200 font-mono text-xs font-semibold text-zinc-500">
                      {item.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                        <div className="max-w-2xl">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                            {item.organization}
                          </p>
                          <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-zinc-900 sm:text-xl">
                            {item.role}
                          </h3>
                        </div>
                        <span className="shrink-0 border border-zinc-200 px-2.5 py-1 font-mono text-[10px] text-zinc-500">
                          {item.date}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {item.details.map((detail) => (
                          <li key={detail} className="flex gap-2.5 text-sm leading-relaxed text-zinc-500">
                            <span aria-hidden className="mt-[0.65em] h-px w-3 shrink-0 bg-zinc-400" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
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
