import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import SectionHeading from "./SectionHeading";
import Spotlight from "./Spotlight";
import Tilt from "./Tilt";
import { usePortfolio } from "@/content/PortfolioProvider";
import { IconCheck, IconGlobe, IconLayers, IconUsers } from "./icons";

const GROUPS = [
  {
    icon: IconLayers,
    title: "Data & Documentation",
    intro: "Practical tools for field data, analysis, reporting and presentations.",
    items: ["MS Excel", "KoboToolbox", "Google Forms", "MS Word", "PowerPoint"],
  },
  {
    icon: IconGlobe,
    title: "Design & Digital Communication",
    intro: "Content production and dissemination for campaigns, programmes and advocacy.",
    items: ["Canva", "Adobe Photoshop", "Illustrator & InDesign", "Basic video editing", "Facebook · YouTube · LinkedIn · X"],
  },
  {
    icon: IconUsers,
    title: "Collaboration & Delivery",
    intro: "Remote and field coordination with teams, partners and stakeholders.",
    items: ["Zoom", "MS Teams", "Google Meet", "Digital project-management tools", "Training & facilitation"],
  },
];

const THEMATIC_AREAS = [
  "Right to Food & Nutrition",
  "Food security",
  "Human rights",
  "SRHR",
  "GBV",
  "Women, Peace & Security",
  "Youth development",
  "Humanitarian response",
  "Community resilience",
];

export default function Toolbox() {
  const { content } = usePortfolio();
  const groups = content.tools?.groups ?? GROUPS;
  const themes = content.tools?.themes ?? THEMATIC_AREAS;
  const iconMap = { layers: IconLayers, globe: IconGlobe, users: IconUsers };
  return (
    <section id="tools" aria-labelledby="tools-heading" className="relative border-t border-zinc-200 bg-zinc-50 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="tools-heading"
          eyebrow="06 · Tools & thematic experience"
          title={
            <>
              A practical <span className="text-zinc-400">field-to-digital toolkit</span>
            </>
          }
          description="Tools and platforms used for research, documentation, content production, coordination and programme delivery."
        />

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 110} y={16} className="h-full">
              <Tilt className="h-full" max={3.2}>
                <Spotlight className="card-hover glass group flex h-full flex-col p-7">
                  <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden border border-zinc-200 bg-zinc-100 text-zinc-900 transition-colors duration-300 group-hover:border-zinc-900 group-hover:text-white">
                    <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-zinc-900 transition-transform duration-400 group-hover:scale-y-100" />
                    {(() => { const Icon = typeof group.icon === "string" ? iconMap[group.icon as keyof typeof iconMap] || IconLayers : group.icon; return <Icon className="relative z-10 h-5 w-5" />; })()}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-zinc-900">
                    <AmbientText variant="sheen" delay={100 + i * 80}>
                      {group.title}
                    </AmbientText>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">{group.intro}</p>
                  <ul className="mt-5 flex-1 space-y-3 border-t border-zinc-200 pt-5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-600 transition-transform duration-300 hover:translate-x-1">
                        <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-900" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Spotlight>
              </Tilt>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180} y={14}>
          <div className="mt-6 border border-zinc-200 bg-white p-6 sm:p-8">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
              <AmbientText variant="eyebrow">Thematic areas</AmbientText>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {themes.map((area) => (
                <span key={area} className="hover-curtain-up cursor-default border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-600">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
