import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import RollText from "./RollText";
import SectionHeading from "./SectionHeading";
import { RESUME_URL } from "@/constants";
import { usePortfolio } from "@/content/PortfolioProvider";
import { cn } from "@/utils/cn";
import { IconArrowUpRight, IconDownload } from "./icons";

type Domain = "meal" | "media" | "programme";
type Filter = "all" | Domain;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All experience" },
  { id: "meal", label: "MEAL & research" },
  { id: "media", label: "Media & communication" },
  { id: "programme", label: "Programme & field" },
];

const EXPERIENCE: {
  num: string;
  organization: string;
  role: string;
  date: string;
  domains: Domain[];
  details: string[];
}[] = [
  {
    num: "01",
    organization: "Participatory Research & Action Network (PRAAN)",
    role: "Media & Communication Officer — Right to Food & Nutrition Project",
    date: "Feb 2026 — Present",
    domains: ["media"],
    details: [
      "Develop English and Bangla press releases, news, blogs, case studies, event reports and advocacy materials.",
      "Manage Facebook, YouTube, LinkedIn and X; coordinate journalists, media houses, partners and stakeholders.",
      "Produce campaign assets, newsletters, fact sheets and reports while supporting field documentation and media coverage.",
    ],
  },
  {
    num: "02",
    organization: "Concerned Women for Family Development (CWFD)",
    role: "Field Officer / Project Coordinator / Field Manager",
    date: "Sep 2023 — Jan 2026",
    domains: ["meal", "programme"],
    details: [
      "WPS (2025), Humanitarian Eastern Flood Response (2024), and SRHR & GBV under UNFPA's Adolescent and Youth Programme (2023).",
      "Managed project cycles across three districts, led field teams and partner-capacity building, and strengthened monitoring and programme documentation.",
      "Coordinated flood response and delivered GBV/SRHR, emergency preparedness and youth leadership training at scale.",
    ],
  },
  {
    num: "03",
    organization: "Noakhali Rural Development Society (NRDS)",
    role: "Media & Communication Officer | Monitoring, Evaluation & Shared Learning Officer",
    date: "Aug 2022",
    domains: ["meal", "media"],
    details: [
      "Designed M&E tools for field research, data collection, reporting, shared learning and programme decisions.",
      "Produced campaign and policy content, built partner communication capacity and documented good practices.",
      "Organized youth and civil-society dialogue supporting SDG localization across EPR and SPP-2 assignments.",
    ],
  },
  {
    num: "04",
    organization: "Globe Soft Drinks Ltd.",
    role: "Senior Executive, Brand",
    date: "Feb 2018",
    domains: ["media"],
    details: [
      "Developed marketing communication plans, analyzed competitor strategies and measured campaigns against ROI and KPIs.",
      "Prepared market and sales trend reports and conducted research to inform brand strategy.",
      "Planned outdoor campaigns, TV/radio schedules, launches and events with agencies, teams, media budgets and schedules.",
    ],
  },
  {
    num: "05",
    organization: "Bangladesh Institute of Theatrical Arts (BITA)",
    role: "Organizer (Folk Drama)",
    date: "Feb 2013",
    domains: ["media", "programme"],
    details: [
      "Worked with 30 Union Parishad elected bodies to strengthen community engagement and participation in folk-drama programmes.",
      "Developed communication strategies for community motivation and led a team of nine to deliver a drama production within four days.",
    ],
  },
];

export default function Benefits() {
  const { content, cvUrl } = usePortfolio();
  const experience = (content.experience ?? EXPERIENCE) as typeof EXPERIENCE;
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(
    () => (filter === "all" ? experience : experience.filter((item) => item.domains.includes(filter))),
    [filter, experience]
  );

  const countFor = (id: Filter) =>
    id === "all" ? experience.length : experience.filter((item) => item.domains.includes(id)).length;

  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative border-t border-zinc-200 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="experience-heading"
              align="left"
              eyebrow="05 · Professional experience"
              title={
                <>
                  A decade across <span className="text-zinc-400">field, media and brand</span>
                </>
              }
              description="Progressive experience in development programming, MEAL, strategic communication, humanitarian response and brand management."
            />
            <Reveal delay={200} y={14}>
              <a
                href={cvUrl || RESUME_URL}
                download
                className="btn-shine group mt-8 inline-flex items-center gap-2 bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800"
              >
                <IconDownload className="h-4 w-4" />
                <RollText className="[&_.hover-roll-clone]:!text-white">Download full CV</RollText>
              </a>
            </Reveal>
          </div>

          <div>
            <Reveal y={12}>
              <div className="mb-5 border border-zinc-200 bg-white p-3">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter experience by discipline">
                  {FILTERS.map((item) => {
                    const selected = filter === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setFilter(item.id)}
                        className={cn(
                          "flex items-center gap-2 border px-3 py-2 text-left font-mono text-[10px] font-semibold uppercase tracking-[0.08em] transition-all duration-300",
                          selected
                            ? "border-zinc-900 bg-zinc-900 text-white"
                            : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-900 hover:text-zinc-900"
                        )}
                      >
                        <span>{item.label}</span>
                        <span className={cn("text-[9px]", selected ? "text-zinc-300" : "text-zinc-400")}>
                          {String(countFor(item.id)).padStart(2, "0")}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p aria-live="polite" className="mt-3 border-t border-zinc-200 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                  Showing {filtered.length} of {experience.length} roles · select a discipline to refine
                </p>
              </div>
            </Reveal>

            <ol>
              {filtered.map((item, i) => (
                <Reveal key={`${filter}-${item.num}`} delay={i * 90} y={16}>
                  <li className="group relative border-b border-zinc-200 px-4 py-8 transition-colors duration-300 last:border-0 hover:bg-zinc-50 first:pt-2">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-zinc-900 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                    <div className="flex items-start gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-zinc-200 font-mono text-xs font-bold text-zinc-400 transition-all duration-300 group-hover:border-zinc-900 group-hover:bg-zinc-900 group-hover:text-white">
                        {item.num}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-2">
                          <div>
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-400">
                              <AmbientText variant="eyebrow">{item.organization}</AmbientText>
                            </p>
                            <h3 className="mt-2 max-w-2xl font-display text-lg font-semibold leading-snug text-zinc-900 transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
                              <AmbientText variant="sheen" delay={100 + i * 70}>
                                {item.role}
                              </AmbientText>
                            </h3>
                          </div>
                          <span className="flex shrink-0 items-center gap-2 border border-zinc-200 px-2.5 py-1 font-mono text-[10px] text-zinc-500">
                            {item.date}
                            <IconArrowUpRight className="h-3 w-3 text-zinc-300 transition-colors group-hover:text-zinc-900" />
                          </span>
                        </div>
                        <ul className="mt-4 space-y-2.5">
                          {item.details.map((detail) => (
                            <li key={detail} className="flex gap-2.5 text-sm leading-relaxed text-zinc-500">
                              <span aria-hidden className="mt-[0.65em] h-px w-3 shrink-0 bg-zinc-400" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
