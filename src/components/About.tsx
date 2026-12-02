import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "@/content/PortfolioProvider";

const FOCUS = [
  "MEAL & field research",
  "Strategic communication",
  "Programme delivery",
];

export default function About() {
  const { content } = usePortfolio();
  const profile = content.profile;

  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-zinc-200 py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-5xl gap-8 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <SectionHeading
            id="about-heading"
            align="left"
            eyebrow="About"
            title={<>A little about <span className="text-zinc-400">my work</span></>}
          />
        </div>

        <Reveal y={12}>
          <p className="text-base leading-8 text-zinc-600 sm:text-lg">
            {profile.summary}
          </p>

          <div className="mt-7 grid gap-4 border-t border-zinc-200 pt-5 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Current role
              </p>
              <p className="mt-2 text-sm font-semibold text-zinc-900">{profile.current.role}</p>
              <p className="mt-1 text-sm text-zinc-500">{profile.current.organization}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Focus areas
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {FOCUS.map((item) => (
                  <li key={item} className="border border-zinc-200 px-2.5 py-1.5 text-xs text-zinc-600">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
