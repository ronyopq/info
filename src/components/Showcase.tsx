import { useState } from "react";
import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import RollText from "./RollText";
import SectionHeading from "./SectionHeading";
import Spotlight from "./Spotlight";
import Tilt from "./Tilt";
import { EMAIL, RESUME_URL } from "@/constants";
import { usePortfolio } from "@/content/PortfolioProvider";
import { cn } from "@/utils/cn";
import { IconArrowUpRight, IconCheck, IconDownload, IconPlus } from "./icons";

/* ---------- CV-based programme artefacts ---------- */

function FieldImpactReport() {
  const rows = [
    ["Head Teachers", "530", "GBV / SRHR training"],
    ["Youth Forum Members", "400", "Leadership development"],
    ["Students", "730", "Across 30 schools"],
  ];
  return (
    <div className="flex h-full bg-zinc-50">
      <div className="hidden w-28 border-r border-zinc-200 bg-white p-4 sm:block">
        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-zinc-400">Report index</p>
        {["Reach", "Training", "Response", "Learning"].map((item, i) => (
          <div key={item} className={cn("mt-3 px-2 py-1.5 font-mono text-[9px]", i === 0 ? "bg-zinc-900 text-white" : "text-zinc-400")}>
            0{i + 1} · {item}
          </div>
        ))}
      </div>
      <div className="flex-1 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">Training & youth leadership</p>
            <p className="mt-1 font-display text-base font-bold text-zinc-900">Field impact summary</p>
          </div>
          <span className="border border-zinc-300 px-2 py-1 font-mono text-[9px] text-zinc-500">2023—2026</span>
        </div>
        <div className="mt-4 border-t border-zinc-300">
          {rows.map(([label, value, note], i) => (
            <div key={label} className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-zinc-200 py-3">
              <div>
                <p className="text-xs font-semibold text-zinc-800">{label}</p>
                <p className="mt-0.5 font-mono text-[9px] text-zinc-400">{note}</p>
              </div>
              <p className="font-display text-2xl font-bold text-zinc-900">{value}</p>
              <span aria-hidden className="col-span-2 h-1 origin-left bg-zinc-200">
                <span
                  className="bar block h-full bg-zinc-900"
                  style={{ width: `${[73, 55, 100][i]}%`, animationDelay: `${i * 100}ms` }}
                />
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="border border-zinc-200 bg-white p-3">
            <p className="font-display text-xl font-bold text-zinc-900">30</p>
            <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">Schools</p>
          </div>
          <div className="border border-zinc-200 bg-white p-3">
            <p className="font-display text-xl font-bold text-zinc-900">03</p>
            <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">Districts</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CommunicationDesk() {
  const formats = ["Press release", "News story", "Blog", "Case study", "Event report", "Fact sheet"];
  return (
    <div className="h-full bg-zinc-50 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">Bilingual communication desk</p>
          <p className="mt-1 font-display text-base font-bold text-zinc-900">Right to Food &amp; Nutrition</p>
        </div>
        <span className="bg-zinc-900 px-2 py-1 font-mono text-[9px] text-white">EN / বাংলা</span>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
        <div className="border border-zinc-200 bg-white p-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400">Content formats</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {formats.map((format) => (
              <span key={format} className="border border-zinc-200 px-2 py-1.5 text-[10px] text-zinc-600">{format}</span>
            ))}
          </div>
        </div>
        <div className="border border-zinc-200 bg-white p-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400">Dissemination</p>
          <div className="mt-2 space-y-1.5">
            {["Facebook", "YouTube", "LinkedIn", "X"].map((channel, i) => (
              <div key={channel} className="flex items-center justify-between border-b border-zinc-100 pb-1.5 text-[10px] text-zinc-600">
                <span>{channel}</span>
                <span className="font-mono text-[9px] text-zinc-400">0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 border-l-2 border-zinc-900 bg-white px-3 py-2 text-[10px] leading-relaxed text-zinc-500">
        Advocacy · programme visibility · public engagement · media coordination
      </div>
    </div>
  );
}

function MealLearningSystem() {
  const steps = ["Plan", "Collect", "Analyse", "Learn"];
  return (
    <div className="h-full bg-zinc-50 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">Monitoring · evaluation · shared learning</p>
          <p className="mt-1 font-display text-base font-bold text-zinc-900">Evidence-to-action system</p>
        </div>
        <span className="border border-zinc-300 px-2 py-1 font-mono text-[9px] text-zinc-500">FIELD</span>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-1.5">
        {steps.map((step, i) => (
          <div key={step} className="relative border border-zinc-200 bg-white px-1 py-3 text-center">
            <span className="font-mono text-[9px] text-zinc-400">0{i + 1}</span>
            <p className="mt-1 text-[10px] font-semibold text-zinc-700">{step}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="border border-zinc-200 bg-white p-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400">Data tools</p>
          <div className="mt-2 space-y-1.5 text-[10px] text-zinc-600">
            <p>— KoboToolbox</p>
            <p>— MS Excel</p>
            <p>— Google Forms</p>
          </div>
        </div>
        <div className="border border-zinc-200 bg-white p-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400">Knowledge outputs</p>
          <div className="mt-2 space-y-1.5 text-[10px] text-zinc-600">
            <p>— Policy briefs</p>
            <p>— Good practices</p>
            <p>— Narrative reports</p>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2 border border-zinc-200 bg-white px-3 py-2 text-[10px] text-zinc-600">
        <IconCheck className="h-3.5 w-3.5 text-zinc-900" />
        Youth &amp; civil-society dialogue for SDG localization
      </div>
    </div>
  );
}

const PROGRAMMES = [
  {
    title: "Integrated Field Programmes",
    organization: "Concerned Women for Family Development (CWFD)",
    date: "Sep 2023 — Jan 2026",
    role: "Field Officer / Project Coordinator / Field Manager",
    desc: "Managed project cycles across three districts spanning Women, Peace and Security, humanitarian flood response, and SRHR & GBV programming with UNFPA's Adolescent and Youth Programme.",
    tags: ["WPS · 2025", "Flood Response · 2024", "SRHR & GBV · 2023"],
    notes: [
      "Covered planning, implementation, monitoring, budgeting, logistics, team coordination, partner engagement and donor reporting.",
      "Led field teams and partner-capacity building on GBV prevention, SRHR and the Women, Peace and Security agenda.",
      "Coordinated emergency flood-response activities and resource distribution to thousands of households with local government, media, community leaders and partners.",
      "Helped establish a Youth Forum Alliance across Noakhali, Feni and Khagrachari.",
    ],
    metrics: [
      { value: "530", label: "head teachers" },
      { value: "400", label: "youth members" },
      { value: "730", label: "students" },
      { value: "30", label: "schools" },
    ],
    mock: <FieldImpactReport />,
    featured: true,
  },
  {
    title: "Right to Food & Nutrition Communication",
    organization: "Participatory Research & Action Network (PRAAN)",
    date: "Feb 2026 — Present",
    role: "Media & Communication Officer",
    desc: "Develop bilingual advocacy and programme communication, manage digital dissemination, and coordinate journalists, media houses, partners and stakeholders for greater campaign reach.",
    tags: ["Advocacy", "Media relations", "Food security", "Human rights"],
    notes: [
      "Develop press releases, news stories, blogs, case studies, event reports and communication materials in English and Bangla.",
      "Manage content across Facebook, YouTube, LinkedIn and X while coordinating with programme teams and stakeholders.",
      "Produce posters, banners, newsletters, presentations, fact sheets and reports, alongside field documentation and campaign reporting.",
    ],
    metrics: [
      { value: "EN+BN", label: "bilingual content" },
      { value: "04", label: "digital channels" },
      { value: "Media", label: "relations & coverage" },
    ],
    mock: <CommunicationDesk />,
    featured: false,
  },
  {
    title: "MEAL & Shared Learning Systems",
    organization: "Noakhali Rural Development Society (NRDS)",
    date: "Aug 2022",
    role: "Media & Communication Officer | M&E & Shared Learning Officer",
    desc: "Combined field monitoring and research with campaign, policy and digital communication across MJF-supported EPR and The Asia Foundation-supported SPP-2 assignments.",
    tags: ["M&E tools", "Field research", "Policy briefs", "SDGs"],
    notes: [
      "Designed and used M&E tools and systems for field research, data collection, reporting, shared learning and data-informed programme decisions.",
      "Produced campaign and policy content, website and social media material, promotional assets, opinion-piece inputs and policy briefs.",
      "Built partner communication capacity, developed media and civil-society relationships, and documented good practices through photographs and narrative reports.",
      "Organized youth and civil-society dialogue supporting localization of the Sustainable Development Goals.",
    ],
    metrics: [
      { value: "M&E", label: "tools & systems" },
      { value: "SDGs", label: "localization dialogue" },
      { value: "02", label: "partner projects" },
    ],
    mock: <MealLearningSystem />,
    featured: false,
  },
];

export default function Showcase() {
  const { content, cvUrl } = usePortfolio();
  const programmes = content.programmes ?? PROGRAMMES;
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({});

  const toggleNote = (title: string) => {
    setOpenNotes((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <section id="programmes" aria-labelledby="programmes-heading" className="relative border-t border-zinc-200 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="programmes-heading"
          eyebrow="02 · Selected programmes"
          title={
            <>
              Fieldwork translated <span className="text-zinc-400">into outcomes</span>
            </>
          }
          description="Selected assignments across MEAL, humanitarian response, youth development, advocacy and strategic communication."
        />

        <div className="mt-16 grid items-start gap-5 [perspective:1400px] lg:grid-cols-2">
          {programmes.map((programme, i) => {
            const expanded = !!openNotes[programme.title];
            const inquiry = `mailto:${content.profile.email || EMAIL}?subject=${encodeURIComponent(`Discussion about ${programme.title}`)}`;
            return (
              <Reveal key={programme.title} delay={i * 120} y={18} className={programme.featured ? "lg:col-span-2" : "h-full"}>
                <Tilt className="h-full" max={2.2}>
                  <Spotlight className="card-hover glass group flex h-full flex-col overflow-hidden">
                    <div className="border-b border-zinc-200 bg-zinc-50 p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                          Programme file · 0{i + 1}
                        </span>
                        <span className="border border-zinc-200 bg-white px-2.5 py-1 font-mono text-[10px] text-zinc-500">
                          {programme.date}
                        </span>
                      </div>
                      <div className={cn("mt-4 overflow-hidden border border-zinc-200", programme.featured ? "h-72 sm:h-80" : "h-64 sm:h-72")}>
                        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.025]">
                          {programme.visual === "communication" ? <CommunicationDesk /> : programme.visual === "meal" ? <MealLearningSystem /> : <FieldImpactReport />}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                            <AmbientText variant="eyebrow">{programme.organization}</AmbientText>
                          </p>
                          <h3 className="mt-2 font-display text-xl font-semibold text-zinc-900 transition-transform duration-300 group-hover:translate-x-1">
                            <AmbientText variant="sheen" delay={100}>
                              {programme.title}
                            </AmbientText>
                          </h3>
                          <p className="mt-1.5 text-xs font-medium text-zinc-500">{programme.role}</p>
                        </div>
                        <div className="flex shrink-0 gap-2">
                          <a
                            href={inquiry}
                            aria-label={`Discuss ${programme.title} by email`}
                            title="Discuss this assignment"
                            className="hover-curtain-up flex h-10 w-10 items-center justify-center border border-zinc-200 text-zinc-500"
                          >
                            <IconArrowUpRight className="h-4 w-4" />
                          </a>
                          <a
                            href={cvUrl || RESUME_URL}
                            download
                            aria-label={`Download CV for details about ${programme.title}`}
                            title="Download CV"
                            className="hover-curtain-up flex h-10 w-10 items-center justify-center border border-zinc-200 text-zinc-500"
                          >
                            <IconDownload className="h-4 w-4" />
                          </a>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {programme.tags.map((tag) => (
                          <span key={tag} className="hover-curtain-up cursor-default border border-zinc-200 px-2 py-1 font-mono text-[11px] font-medium text-zinc-500">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-500">
                        <AmbientText variant="breathe" delay={160}>
                          {programme.desc}
                        </AmbientText>
                      </p>

                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => toggleNote(programme.title)}
                          aria-expanded={expanded}
                          className="group/btn relative inline-flex items-center gap-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 transition-colors hover:text-zinc-900"
                        >
                          <IconPlus className={cn("h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:rotate-90", expanded && "rotate-45 text-zinc-900 group-hover/btn:rotate-45")} />
                          <RollText>{expanded ? "Hide assignment details" : "Assignment details"}</RollText>
                        </button>
                        <div className={cn("grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]", expanded ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                          <div className="min-h-0 overflow-hidden">
                            <ul className="space-y-2 border-l-2 border-zinc-900 bg-zinc-50 px-4 py-3 text-xs leading-relaxed text-zinc-600">
                              {programme.notes.map((note) => (
                                <li key={note}>— {note}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3 border-t border-zinc-200 pt-5">
                        {programme.metrics.map((metric) => (
                          <div key={metric.label} className="transition-transform duration-300 hover:-translate-y-0.5">
                            <p className="font-display text-lg font-bold text-zinc-900">
                              <AmbientText variant="sheen">{metric.value}</AmbientText>
                            </p>
                            <p className="font-mono text-[10px] text-zinc-400">{metric.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Spotlight>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
