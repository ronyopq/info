import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import SectionHeading from "./SectionHeading";
import Spotlight from "./Spotlight";
import { usePortfolio } from "@/content/PortfolioProvider";
import { IconCheck, IconGauge, IconGlobe, IconSearch } from "./icons";

const STEPS = [
  {
    number: "01",
    icon: IconSearch,
    title: "Listen & assess",
    description: "Start with communities, programme teams and partners. Use field research and stakeholder engagement to understand the real context before defining the response.",
    outputs: ["Field research", "Stakeholder consultation", "Community mobilization"],
  },
  {
    number: "02",
    icon: IconGauge,
    title: "Measure & document",
    description: "Build practical monitoring systems, collect reliable field data and document progress so programme decisions are grounded in evidence.",
    outputs: ["MEAL frameworks", "KoboToolbox & Excel", "Monitoring documentation"],
  },
  {
    number: "03",
    icon: IconGlobe,
    title: "Communicate clearly",
    description: "Translate evidence and field realities into accessible bilingual reporting, media content and advocacy for each intended audience.",
    outputs: ["Donor & evaluation reports", "Press & case studies", "Policy and IEC content"],
  },
  {
    number: "04",
    icon: IconCheck,
    title: "Learn & improve",
    description: "Share learning with teams and partners, strengthen capacity and use evidence to improve delivery, accountability and future programme design.",
    outputs: ["Shared learning", "Partner capacity building", "Data-informed decisions"],
  },
];

export default function Approach() {
  const { content } = usePortfolio();
  const steps = content.approach ?? STEPS;
  const iconMap = { search: IconSearch, gauge: IconGauge, globe: IconGlobe, check: IconCheck };
  return (
    <section id="approach" aria-labelledby="approach-heading" className="relative border-t border-zinc-200 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="approach-heading"
          eyebrow="05 · Working approach"
          title={
            <>
              From field evidence <span className="text-zinc-400">to shared action</span>
            </>
          }
          description="A practical working cycle that connects community context, monitoring, bilingual communication and continuous programme learning."
        />

        <div className="relative mt-16">
          <span aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-zinc-200 lg:block" />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 100} y={16} className="h-full">
                <li className="h-full">
                  <Spotlight className="card-hover group flex h-full flex-col border border-zinc-200 bg-white p-6">
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center border border-zinc-900 bg-white font-mono text-xs font-bold text-zinc-900 transition-colors duration-300 group-hover:bg-zinc-900 group-hover:text-white">
                        {step.number}
                      </span>
                      {(() => { const Icon = typeof step.icon === "string" ? iconMap[step.icon as keyof typeof iconMap] || IconCheck : step.icon; return <Icon className="h-5 w-5 text-zinc-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-zinc-900" />; })()}
                    </div>
                    <h3 className="mt-6 font-display text-lg font-semibold text-zinc-900">
                      <AmbientText variant="sheen" delay={100 + i * 70}>
                        {step.title}
                      </AmbientText>
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-500">
                      <AmbientText variant="breathe" delay={170 + i * 70}>
                        {step.description}
                      </AmbientText>
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-zinc-200 pt-4">
                      {step.outputs.map((output) => (
                        <li key={output} className="flex items-start gap-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-zinc-400 transition-colors duration-300 hover:text-zinc-900">
                          <span aria-hidden className="mt-[0.5em] h-px w-2.5 shrink-0 bg-current" />
                          {output}
                        </li>
                      ))}
                    </ul>
                  </Spotlight>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
