import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import RollText from "./RollText";
import SectionHeading from "./SectionHeading";
import Spotlight from "./Spotlight";
import Tilt from "./Tilt";
import { EMAIL_HREF } from "@/constants";
import { usePortfolio } from "@/content/PortfolioProvider";
import { IconArrowUpRight, IconBriefcase, IconCheck } from "./icons";

const EDUCATION = [
  {
    year: "2010",
    degree: "Master of Business Studies (MBS)",
    subject: "Management",
    institution: "Noakhali Government College",
    university: "National University",
  },
  {
    year: "2009",
    degree: "Bachelor of Business Studies (BBS)",
    subject: "Management",
    institution: "Noakhali Government College",
    university: "National University",
  },
];

export default function Education() {
  const { content } = usePortfolio();
  const education = content.education ?? EDUCATION;
  const referenceHref = `mailto:${content.profile.email}?subject=${encodeURIComponent("Reference request — " + content.profile.name)}`;
  return (
    <section id="education" aria-labelledby="education-heading" className="relative border-t border-zinc-200 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="education-heading"
          eyebrow="08 · Education & references"
          title={
            <>
              Management education, <span className="text-zinc-400">development practice</span>
            </>
          }
          description="Academic grounding in management combined with more than a decade of hands-on development and communication experience."
        />

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 110} y={16} className="h-full">
              <Tilt className="h-full" max={3}>
                <Spotlight className="card-hover glass group flex h-full flex-col p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-900 transition-colors duration-300 group-hover:border-zinc-900 group-hover:bg-zinc-900 group-hover:text-white">
                      <IconBriefcase className="h-4 w-4" />
                    </span>
                    <span className="border border-zinc-200 px-3 py-1 font-mono text-xs text-zinc-500">{item.year}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-zinc-900">
                    <AmbientText variant="sheen" delay={100 + i * 80}>
                      {item.degree}
                    </AmbientText>
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-zinc-700">{item.subject}</p>
                  <div className="mt-5 flex-1 border-t border-zinc-200 pt-5 text-sm leading-relaxed text-zinc-500">
                    <p>{item.institution}</p>
                    <p className="mt-1">{item.university}</p>
                  </div>
                </Spotlight>
              </Tilt>
            </Reveal>
          ))}

          <Reveal delay={220} y={16} className="h-full">
            <Tilt className="h-full" max={3}>
              <div className="group relative flex h-full flex-col bg-zinc-900 p-7 text-white transition-transform duration-400 hover:-translate-y-1 sm:p-8">
                <span className="flex h-10 w-10 items-center justify-center border border-white/25 text-white">
                  <IconCheck className="h-4 w-4" />
                </span>
                <p className="mt-6 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Professional references</p>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">Available upon request</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                  References can be shared directly during a professional discussion or recruitment process.
                </p>
                <a href={referenceHref || EMAIL_HREF} className="btn-shine group/cta mt-7 inline-flex items-center justify-center gap-2 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-200">
                  <RollText>Request references</RollText>
                  <IconArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
                </a>
              </div>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
