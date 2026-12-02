import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "@/content/PortfolioProvider";
import { RESUME_URL } from "@/constants";
import { IconDownload } from "./icons";

const SUMMARIES = [
  "Bilingual press, advocacy content and media coordination for the Right to Food & Nutrition Project.",
  "Field-team leadership and programme delivery across WPS, flood response and SRHR/GBV assignments.",
  "MEAL tools, field research, reporting and shared learning across development programmes.",
];

export default function Benefits() {
  const { content, cvUrl } = usePortfolio();
  const experience = content.experience ?? [];
  const featured = experience.slice(0, 3);
  const earlier = experience.slice(3);

  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-b border-zinc-200 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="experience-heading"
            align="left"
            eyebrow="Experience"
            title={<>Selected <span className="text-zinc-400">experience</span></>}
            description="A concise overview of recent roles. My full career history is available in the CV."
          />
          <Reveal delay={100} y={10}>
            <a
              href={cvUrl || RESUME_URL}
              download
              className="inline-flex shrink-0 items-center gap-2 border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              <IconDownload className="h-3.5 w-3.5" /> Full CV
            </a>
          </Reveal>
        </div>

        <ol className="mt-10">
          {featured.map((item, index) => (
            <Reveal key={item.num ?? item.organization} delay={index * 70} y={10}>
              <li className="grid gap-2 border-t border-zinc-200 py-5 sm:grid-cols-[1fr_auto] sm:gap-8">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    {item.organization}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-zinc-900 sm:text-lg">
                    {item.role}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-500">
                    {SUMMARIES[index] ?? item.details?.[0]}
                  </p>
                </div>
                <span className="font-mono text-[10px] text-zinc-400 sm:pt-1">{item.date}</span>
              </li>
            </Reveal>
          ))}
        </ol>

        {earlier.length > 0 && (
          <p className="border-t border-zinc-200 pt-4 text-xs leading-relaxed text-zinc-500">
            Earlier experience: {earlier.map((item) => `${item.organization} (${item.date})`).join(" · ")}.
          </p>
        )}
      </div>
    </section>
  );
}
