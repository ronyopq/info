import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import SectionHeading from "./SectionHeading";
import Spotlight from "./Spotlight";
import Tilt from "./Tilt";
import { usePortfolio } from "@/content/PortfolioProvider";
import { IconArrowUpRight, IconBriefcase, IconGauge, IconGlobe, IconLayers, IconUsers } from "./icons";

const EXPERTISE = [
  { icon: IconGauge, title: "Monitoring, Evaluation & Learning", desc: "MEAL frameworks, monitoring systems, evaluation reporting and shared learning that turn field evidence into better programme decisions.", tags: ["M&E systems", "Shared learning", "Evaluation"] },
  { icon: IconLayers, title: "Field Research & Data", desc: "Practical data collection and analysis using KoboToolbox, MS Excel and Google Forms, with clear, data-informed documentation.", tags: ["KoboToolbox", "Excel", "Research"] },
  { icon: IconGlobe, title: "Media & Strategic Communication", desc: "Media relations, campaign visibility, social media and stakeholder communication for programmes, public engagement and advocacy.", tags: ["Media relations", "Campaigns", "Social media"] },
  { icon: IconBriefcase, title: "Bilingual Content & Advocacy", desc: "Press releases, news, blogs, case studies, policy briefs, IEC materials and reports written in both English and Bangla.", tags: ["English + Bangla", "Policy briefs", "IEC"] },
  { icon: IconUsers, title: "Programme & Partnership Delivery", desc: "Project cycle management, donor reporting, budgeting, logistics, partner capacity building and coordination across diverse stakeholders.", tags: ["PCM", "Donor reporting", "Partnerships"] },
  { icon: IconUsers, title: "Training & Humanitarian Response", desc: "Team leadership, training and facilitation, community mobilization and emergency response with government, media and community leaders.", tags: ["Facilitation", "Flood response", "Mobilization"] },
];

export default function Features() {
  const { content } = usePortfolio();
  const expertise = content.expertise ?? EXPERTISE;
  const iconMap = { gauge: IconGauge, layers: IconLayers, globe: IconGlobe, briefcase: IconBriefcase, users: IconUsers };

  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="game-section relative py-20 sm:py-24">
      <div className="game-container mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="game-section-topline">
          <span className="game-section-code">02 / SKILL TREE</span>
          <span className="game-section-status"><i /> 06 CORE CAPABILITY NODES</span>
        </div>
        <div className="mt-5">
          <SectionHeading id="expertise-heading" eyebrow="Core expertise · skill tree" title={<>Evidence, communication <span className="text-cyan-600 dark:text-cyan-300">and delivery</span></>} description="Six interconnected capability areas across monitoring and research, strategic communication, programme management and community engagement." />
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 90} y={16} className="h-full">
              <Tilt className="h-full" max={2.5}>
                <Spotlight className="game-skill-card group flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="game-skill-icon">
                      {(() => { const Icon = typeof item.icon === "string" ? iconMap[item.icon as keyof typeof iconMap] || IconGauge : item.icon; return <Icon className="relative z-10 h-5 w-5" />; })()}
                    </div>
                    <span className="game-node-state">UNLOCKED</span>
                  </div>
                  <p className="mt-5 game-overline">SKILL NODE / 0{i + 1}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-zinc-900">
                    <AmbientText variant="sheen" delay={100 + (i % 3) * 60}>{item.title}</AmbientText>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-500">
                    <AmbientText variant="breathe" delay={160 + (i % 3) * 60}>{item.desc}</AmbientText>
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => <span key={tag} className="game-chip">{tag}</span>)}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-zinc-200 pt-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400">CAPABILITY CONFIRMED</span>
                    <IconArrowUpRight className="h-4 w-4 text-cyan-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
