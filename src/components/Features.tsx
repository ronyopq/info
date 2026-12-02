import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import SectionHeading from "./SectionHeading";
import Spotlight from "./Spotlight";
import Tilt from "./Tilt";
import { usePortfolio } from "@/content/PortfolioProvider";
import {
  IconArrowUpRight,
  IconBriefcase,
  IconGauge,
  IconGlobe,
  IconLayers,
  IconUsers,
} from "./icons";

const EXPERTISE = [
  {
    icon: IconGauge,
    title: "Monitoring, Evaluation & Learning",
    desc: "MEAL frameworks, monitoring systems, evaluation reporting and shared learning that turn field evidence into better programme decisions.",
    tags: ["M&E systems", "Shared learning", "Evaluation"],
  },
  {
    icon: IconLayers,
    title: "Field Research & Data",
    desc: "Practical data collection and analysis using KoboToolbox, MS Excel and Google Forms, with clear, data-informed documentation.",
    tags: ["KoboToolbox", "Excel", "Research"],
  },
  {
    icon: IconGlobe,
    title: "Media & Strategic Communication",
    desc: "Media relations, campaign visibility, social media and stakeholder communication for programmes, public engagement and advocacy.",
    tags: ["Media relations", "Campaigns", "Social media"],
  },
  {
    icon: IconBriefcase,
    title: "Bilingual Content & Advocacy",
    desc: "Press releases, news, blogs, case studies, policy briefs, IEC materials and reports written in both English and Bangla.",
    tags: ["English + Bangla", "Policy briefs", "IEC"],
  },
  {
    icon: IconUsers,
    title: "Programme & Partnership Delivery",
    desc: "Project cycle management, donor reporting, budgeting, logistics, partner capacity building and coordination across diverse stakeholders.",
    tags: ["PCM", "Donor reporting", "Partnerships"],
  },
  {
    icon: IconUsers,
    title: "Training & Humanitarian Response",
    desc: "Team leadership, training and facilitation, community mobilization and emergency response with government, media and community leaders.",
    tags: ["Facilitation", "Flood response", "Mobilization"],
  },
];

export default function Features() {
  const { content } = usePortfolio();
  const expertise = content.expertise ?? EXPERTISE;
  const iconMap = { gauge: IconGauge, layers: IconLayers, globe: IconGlobe, briefcase: IconBriefcase, users: IconUsers };
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="expertise-heading"
          eyebrow="01 · Core expertise"
          title={
            <>
              Evidence, communication <span className="text-zinc-400">and delivery</span>
            </>
          }
          description="Hands-on capability across monitoring and research, strategic communication, programme management and community engagement."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 100} y={16} className="h-full">
              <Tilt className="h-full" max={3.5}>
                <Spotlight className="card-hover glass group flex h-full flex-col p-7">
                  <div className="flex items-start justify-between">
                    <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden border border-zinc-200 bg-zinc-100 text-zinc-900 transition-colors duration-300 group-hover:border-zinc-900 group-hover:text-white">
                      <span
                        aria-hidden
                        className="absolute inset-0 origin-bottom scale-y-0 bg-zinc-900 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                      />
                      {(() => { const Icon = typeof item.icon === "string" ? iconMap[item.icon as keyof typeof iconMap] || IconGauge : item.icon; return <Icon className="relative z-10 h-6 w-6 transition-transform duration-400 group-hover:scale-110" />; })()}
                    </div>
                    <IconArrowUpRight className="h-4 w-4 -translate-x-1 translate-y-1 text-zinc-300 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-zinc-900 group-hover:opacity-100" />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-zinc-900 transition-transform duration-300 group-hover:translate-x-1">
                    <AmbientText variant="sheen" delay={100 + (i % 3) * 80}>
                      {item.title}
                    </AmbientText>
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-500">
                    <AmbientText variant="breathe" delay={180 + (i % 3) * 80}>
                      {item.desc}
                    </AmbientText>
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-zinc-200 px-2 py-1 font-mono text-[11px] font-medium text-zinc-500 transition-colors duration-300 group-hover:border-zinc-400 group-hover:text-zinc-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Spotlight>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
