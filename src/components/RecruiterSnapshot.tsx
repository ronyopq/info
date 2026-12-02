import Reveal from "./Reveal";
import { usePortfolio } from "@/content/PortfolioProvider";
import { RESUME_URL } from "@/constants";
import { IconArrowUpRight, IconDownload, IconMapPin } from "./icons";

export default function RecruiterSnapshot() {
  const { content, cvUrl } = usePortfolio();
  const profile = content.profile;
  const current = profile.current;
  const experience = profile.stats[0];
  const districts = profile.stats[1];
  const schools = profile.stats[2];

  return (
    <section
      id="recruiter-snapshot"
      aria-labelledby="recruiter-snapshot-heading"
      className="relative border-b border-zinc-200 bg-zinc-50 py-10 sm:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal y={12}>
          <div className="grid gap-7 lg:grid-cols-[0.9fr_1.6fr] lg:items-center">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-400">
                Recruiter snapshot
              </p>
              <h2
                id="recruiter-snapshot-heading"
                className="mt-2 font-display text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl"
              >
                Professional profile at a glance
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-500">
                {current.role} at {current.organization}. Working across MEAL, programme delivery and strategic communication.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-zinc-500">
                <IconMapPin className="h-3.5 w-3.5 text-zinc-900" />
                {profile.location}
                <span aria-hidden>·</span>
                {profile.languages}
              </div>
            </div>

            <div className="grid grid-cols-2 border border-zinc-200 bg-white sm:grid-cols-4">
              <div className="border-b border-r border-zinc-200 p-4 sm:border-b-0">
                <p className="font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                  {experience.value}{experience.suffix}
                </p>
                <p className="mt-1 text-xs leading-snug text-zinc-500">{experience.label}</p>
              </div>
              <div className="border-b border-zinc-200 p-4 sm:border-b-0 sm:border-r">
                <p className="font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                  {districts.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-zinc-500">{districts.label}</p>
              </div>
              <div className="border-r border-zinc-200 p-4">
                <p className="font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                  {schools.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-zinc-500">{schools.label}</p>
              </div>
              <div className="p-4">
                <p className="font-display text-lg font-bold tracking-tight text-zinc-900 sm:text-xl">
                  EN / বাংলা
                </p>
                <p className="mt-1 text-xs leading-snug text-zinc-500">Working languages</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} y={10}>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-200 pt-5">
            <a
              href="#case-studies"
              className="inline-flex items-center gap-2 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-700"
            >
              Explore case studies <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#selected-work"
              className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900"
            >
              Selected work <IconArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={cvUrl || RESUME_URL}
              download
              className="inline-flex items-center gap-2 px-2 py-2.5 text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-900"
            >
              <IconDownload className="h-3.5 w-3.5" /> Download CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
