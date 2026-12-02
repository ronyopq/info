import { useState } from "react";
import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import SectionHeading from "./SectionHeading";
import Spotlight from "./Spotlight";
import { usePortfolio } from "@/content/PortfolioProvider";
import { cn } from "@/utils/cn";
import { IconPlus } from "./icons";

const FAQS = [
  {
    q: "What is your current role?",
    a: "Since February 2026, I have been working as Media & Communication Officer for the Right to Food & Nutrition Project at Participatory Research & Action Network (PRAAN).",
  },
  {
    q: "Where are you based, and where have you worked?",
    a: "I am based in Noakhali, Bangladesh. My recent programme delivery and Youth Forum Alliance work spans Noakhali, Feni and Khagrachari, alongside field research, media and partner coordination.",
  },
  {
    q: "What languages do you work in?",
    a: "I produce professional communication in both English and Bangla, including press releases, news stories, blogs, case studies, event reports, policy content, presentations and programme reports.",
  },
  {
    q: "What MEAL and research tools do you use?",
    a: "My practical toolkit includes KoboToolbox, MS Excel and Google Forms for data collection and analysis, alongside MS Word and PowerPoint for evaluation reporting, shared learning and presentations.",
  },
  {
    q: "Which thematic areas does your experience cover?",
    a: "Right to Food & Nutrition, food security, human rights, SRHR, GBV, Women, Peace and Security, youth development, humanitarian response and community resilience.",
  },
  {
    q: "Are professional references available?",
    a: "Yes. References are available upon request. You can contact me at rony.opq@gmail.com, call +8801711-335951, or use WhatsApp at +8801712-417417.",
  },
];

export default function Faq() {
  const { content } = usePortfolio();
  const faqs = content.faqs ?? FAQS;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative border-t border-zinc-200 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <SectionHeading
          id="faq-heading"
          eyebrow="09 · Professional FAQ"
          title={
            <>
              Quick answers for <span className="text-zinc-400">recruiters & partners</span>
            </>
          }
          description="A concise overview of my current role, location, working languages, tools and thematic experience."
        />

        <div className="mt-14 space-y-3">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={item.q} delay={i * 75} y={14}>
                <Spotlight className={cn("card-hover glass group overflow-hidden", open && "border-zinc-900")}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base font-semibold text-zinc-900 transition-transform duration-300 group-hover:translate-x-1 sm:text-lg">
                      <AmbientText variant="sheen" delay={60 + i * 60}>
                        {item.q}
                      </AmbientText>
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-300",
                        open
                          ? "rotate-45 border-zinc-900 bg-zinc-900 text-white"
                          : "border-zinc-300 text-zinc-500 group-hover:border-zinc-900 group-hover:bg-zinc-900 group-hover:text-white"
                      )}
                    >
                      <IconPlus className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    className={cn(
                      "grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="px-6 pb-6 text-sm leading-relaxed text-zinc-500">{item.a}</p>
                    </div>
                  </div>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
