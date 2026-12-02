import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "@/content/PortfolioProvider";
import { IconCheck, IconGlobe, IconLayers, IconUsers, IconBriefcase } from "./icons";

const ICONS = {
  layers: IconLayers,
  globe: IconGlobe,
  users: IconUsers,
};

export default function Background() {
  const { content } = usePortfolio();
  const groups = content.tools?.groups ?? [];
  const themes = content.tools?.themes ?? [];
  const education = content.education ?? [];

  return (
    <section id="background" aria-labelledby="background-heading" className="border-t border-zinc-200 bg-zinc-50 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="background-heading"
          eyebrow="Tools & education"
          title={<>The practical <span className="text-zinc-400">background behind the work</span></>}
          description="A concise view of the tools, platforms and management education that support my work across research, communication and programme delivery."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {groups.map((group, index) => {
              const Icon = typeof group.icon === "string"
                ? ICONS[group.icon as keyof typeof ICONS] || IconLayers
                : group.icon;
              return (
                <Reveal key={group.title} delay={index * 70} y={10} className={index === 2 ? "sm:col-span-2" : ""}>
                  <article className="h-full border border-zinc-200 bg-white p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-900">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-base font-semibold text-zinc-900">{group.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-500">{group.intro}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item} className="border border-zinc-200 px-2.5 py-1.5 text-xs text-zinc-600">{item}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={100} y={10}>
            <aside className="h-full border border-zinc-200 bg-white p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-900">
                  <IconBriefcase className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-zinc-900">Education</h3>
              </div>

              <ol className="mt-5 divide-y divide-zinc-200 border-y border-zinc-200">
                {education.map((item) => (
                  <li key={item.degree} className="py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-semibold text-zinc-900">{item.degree}</h4>
                        <p className="mt-1 text-xs text-zinc-500">{item.subject}</p>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-500">{item.institution}, {item.university}</p>
                      </div>
                      <span className="shrink-0 border border-zinc-200 px-2 py-1 font-mono text-[10px] text-zinc-500">{item.year}</span>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">Thematic experience</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {themes.map((theme) => (
                    <span key={theme} className="border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-[11px] text-zinc-600">{theme}</span>
                  ))}
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
