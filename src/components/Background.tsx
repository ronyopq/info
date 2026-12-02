import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "@/content/PortfolioProvider";
import { IconGlobe, IconLayers, IconUsers, IconBriefcase } from "./icons";

const ICONS = { layers: IconLayers, globe: IconGlobe, users: IconUsers };

export default function Background() {
  const { content } = usePortfolio();
  const groups = content.tools?.groups ?? [];
  const themes = content.tools?.themes ?? [];
  const education = content.education ?? [];

  return (
    <section id="background" aria-labelledby="background-heading" className="game-section border-t border-zinc-200 py-20 sm:py-24">
      <div className="game-container mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="game-section-topline">
          <span className="game-section-code">05 / EQUIPMENT & TRAINING</span>
          <span className="game-section-status"><i /> TOOLKIT DATABASE</span>
        </div>
        <div className="mt-5">
          <SectionHeading id="background-heading" eyebrow="Tools & education · loadout" title={<>The practical <span className="text-cyan-600 dark:text-cyan-300">background behind the work</span></>} description="The tools, platforms, thematic knowledge and management education that support work across research, communication and programme delivery." />
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {groups.map((group, index) => {
              const Icon = typeof group.icon === "string" ? ICONS[group.icon as keyof typeof ICONS] || IconLayers : group.icon;
              return (
                <Reveal key={group.title} delay={index * 70} y={10} className={index === 2 ? "sm:col-span-2" : ""}>
                  <article className="game-loadout-card h-full p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="game-skill-icon"><Icon className="h-5 w-5" /></span>
                      <div>
                        <p className="game-overline">EQUIPMENT SLOT / 0{index + 1}</p>
                        <h3 className="mt-1 font-display text-base font-semibold text-zinc-900">{group.title}</h3>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-500">{group.intro}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => <li key={item} className="game-chip">{item}</li>)}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={100} y={10}>
            <aside className="game-loadout-card h-full p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="game-skill-icon"><IconBriefcase className="h-5 w-5" /></span>
                <div>
                  <p className="game-overline">TRAINING RECORD</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-zinc-900">Education</h3>
                </div>
              </div>

              <ol className="mt-5 divide-y divide-zinc-200 border-y border-zinc-200">
                {education.map((item, index) => (
                  <li key={item.degree} className="py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="game-overline">QUALIFICATION / 0{index + 1}</p>
                        <h4 className="mt-2 text-sm font-semibold text-zinc-900">{item.degree}</h4>
                        <p className="mt-1 text-xs text-zinc-500">{item.subject}</p>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-500">{item.institution}, {item.university}</p>
                      </div>
                      <span className="game-date-chip">{item.year}</span>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-5">
                <p className="game-overline">THEMATIC KNOWLEDGE DATABASE</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {themes.map((theme) => <span key={theme} className="game-chip">{theme}</span>)}
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
