import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Spotlight from "./Spotlight";
import { usePortfolio } from "@/content/PortfolioProvider";
import { IconArrowUpRight, IconBriefcase, IconGlobe, IconLayers, IconUsers } from "./icons";

const ICONS = [IconLayers, IconGlobe, IconBriefcase, IconUsers, IconBriefcase];

export default function WorkGallery() {
  const { content } = usePortfolio();
  const items = content.workGallery;

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="relative border-t border-zinc-200 bg-zinc-50 py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="selected-work-heading"
          eyebrow="Selected work & deliverables"
          title={
            <>
              The work behind <span className="text-zinc-400">the outcomes</span>
            </>
          }
          description="A structured overview of work types and deliverables documented across professional roles in MEAL, communications, programme delivery and brand management."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <Reveal key={item.title} delay={(index % 3) * 80} y={14} className="h-full">
                <Spotlight className="card-hover glass group flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-900 transition-colors duration-300 group-hover:border-zinc-900 group-hover:bg-zinc-900 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-zinc-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-500">{item.description}</p>
                  <div className="mt-5 flex-1 border-t border-zinc-200 pt-4">
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
                      Documented deliverables
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {item.deliverables.map((deliverable) => (
                        <li key={deliverable} className="border border-zinc-200 bg-white px-2.5 py-1.5 text-[11px] text-zinc-600">
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-5 border-t border-zinc-200 pt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-400">
                    Experience · {item.experience}
                  </p>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={160} y={12}>
          <div className="mt-8 grid gap-5 border border-zinc-200 bg-white p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
            <div>
              <p className="font-display text-lg font-bold text-zinc-900">Professional references & work samples</p>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-500">
                Professional references are available upon request. Actual work samples can be added here when the files are available and cleared for public sharing; confidential or partner-owned materials should remain private.
              </p>
            </div>
            <a
              href={"mailto:" + content.profile.email + "?subject=" + encodeURIComponent("Request for professional references or selected work samples")}
              className="inline-flex items-center justify-center gap-2 bg-zinc-900 px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-zinc-700"
            >
              Make an enquiry <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
