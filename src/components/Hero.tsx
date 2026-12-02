import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import RollText from "./RollText";
import Scene3D from "./SafeScene";
import FlipWords from "./FlipWords";
import Magnetic from "./Magnetic";
import { copyText } from "./Toaster";
import { useCountUp, useInView } from "@/hooks/useInView";
import { usePortfolio } from "@/content/PortfolioProvider";
import { useSiteConfig } from "@/config/SiteConfigProvider";
import { RESUME_URL } from "@/constants";
import {
  IconArrowRight,
  IconBriefcase,
  IconCheck,
  IconCopy,
  IconDownload,
  IconMail,
  IconMapPin,
} from "./icons";

function Stat({ value, suffix, label, active, delay }: { value: number; suffix: string; label: string; active: boolean; delay: number }) {
  const n = useCountUp(value, active, 1900);
  return (
    <div className="group relative pt-3 transition-transform duration-300 hover:-translate-y-0.5">
      <span aria-hidden className="absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-zinc-900 transition-transform duration-400 group-hover:scale-x-100" />
      <p className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        <AmbientText variant="sheen" delay={delay}>{`${n}${suffix}`}</AmbientText>
      </p>
      <p className="mt-1.5 text-[13px] font-medium text-zinc-500 transition-colors duration-300 group-hover:text-zinc-900">
        <AmbientText variant="breathe" delay={delay + 100}>{label}</AmbientText>
      </p>
    </div>
  );
}

function LocalClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      try {
        setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" }).format(new Date()));
      } catch {
        setTime("");
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);
  return time ? <span>· Bangladesh ({time})</span> : null;
}

export default function Hero() {
  const { content, cvUrl } = usePortfolio();
  const { config } = useSiteConfig();
  const profile = content.profile;
  const { ref: statsRef, inView: statsInView } = useInView<HTMLDivElement>();
  const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent("Professional opportunity — " + profile.name)}`;
  const whatsappHref = `https://wa.me/${profile.whatsappNumber}`;

  return (
    <section id="top" className="relative overflow-hidden border-b border-zinc-200 pt-32 pb-16 sm:pt-40 sm:pb-24">
      {config.features.hero3d && <Scene3D className="opacity-45 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_42%,black_45%,transparent_100%)] lg:opacity-70" />}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div>
            <Reveal y={14}>
              <div className="inline-flex flex-wrap items-center gap-2.5 border border-zinc-200 bg-white px-4 py-1.5 transition-colors duration-300 hover:border-zinc-900">
                <IconMapPin className="h-3.5 w-3.5 text-zinc-900" />
                <AmbientText variant="breathe" className="text-xs font-semibold text-zinc-700 sm:text-[13px]">
                  {profile.location} · {profile.languages}
                </AmbientText>
                <span className="hidden font-mono text-[11px] text-zinc-400 sm:inline"><LocalClock /></span>
              </div>
            </Reveal>

            <Reveal delay={100} y={16}>
              <h1 className="mt-6 font-display text-[2.15rem] font-bold uppercase leading-[1.08] tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.55rem]">
                <span className="block"><AmbientText variant="sheen" delay={120}>{profile.name}</AmbientText></span>
                <span className="sr-only"> — Monitoring, Evaluation and Learning, Media and Strategic Communication</span>
                <FlipWords className="mt-2 block min-h-[1.2em] text-[0.56em] normal-case tracking-normal text-zinc-400" words={[...profile.roles]} />
              </h1>
            </Reveal>

            <Reveal delay={200} y={16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-500">
                <AmbientText variant="breathe" delay={240}>{profile.summary}</AmbientText>
              </p>
            </Reveal>

            <Reveal delay={300} y={14}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.18}>
                  <a href="#experience" className="btn-shine group inline-flex items-center gap-2 bg-zinc-900 px-7 py-3.5 text-sm font-semibold text-white hover:bg-zinc-800">
                    <RollText className="[&_.hover-roll-clone]:!text-white">Explore experience</RollText>
                    <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </Magnetic>
                <a href={emailHref} className="hover-curtain group inline-flex items-center gap-2 border border-zinc-300 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-800">
                  <IconMail className="h-4 w-4 text-zinc-400 transition-colors" /><span>Email me</span>
                </a>
                <button type="button" onClick={() => copyText(profile.email, "Email copied — thank you!")} aria-label="Copy email address" title={`Copy ${profile.email}`} className="hover-curtain-up inline-flex h-[50px] w-[50px] items-center justify-center border border-zinc-300 bg-white text-zinc-500">
                  <IconCopy className="h-4 w-4" />
                </button>
                <a href={cvUrl || RESUME_URL} download className="group relative inline-flex items-center gap-2 px-3 py-3.5 text-sm font-semibold text-zinc-500 transition-colors hover:text-zinc-900">
                  <IconDownload className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  <RollText>Download CV</RollText>
                  <span aria-hidden className="absolute inset-x-3 bottom-2 h-px origin-left scale-x-0 bg-zinc-900 transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={360} y={12}>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-zinc-400">
                <a href={profile.phoneHref} className="transition-colors hover:text-zinc-900">{profile.phoneDisplay}</a>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="transition-colors hover:text-zinc-900">WhatsApp available</a>
                <span>{profile.email}</span>
              </div>
            </Reveal>

            <Reveal delay={400} y={14}>
              <div ref={statsRef} className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-zinc-200 pt-5">
                {profile.stats.map((stat, index) => (
                  <Stat key={stat.label} {...stat} active={statsInView} delay={160 + index * 100} />
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={260} y={22} className="relative">
            <div className="relative">
              <div className="spotlight card-hover glass relative overflow-hidden">
                <div className="relative flex items-center justify-between gap-3 border-b border-zinc-200 px-5 py-3.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    <IconBriefcase className="h-4 w-4 text-zinc-900" />Professional field brief
                  </div>
                  <span className="border border-zinc-200 px-2 py-1 font-mono text-[10px] text-zinc-500">LIVE</span>
                </div>
                <div className="p-6 sm:p-7">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Current assignment · {profile.current.date}</p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-900">{profile.current.role}</h2>
                  <p className="mt-2 text-sm font-medium text-zinc-700">{profile.current.organization}</p>
                  <p className="mt-1 text-sm text-zinc-500">{profile.current.project}</p>
                  <div className="mt-6 grid grid-cols-2 gap-px border border-zinc-200 bg-zinc-200">
                    {[["MEAL", "Systems & field research"], ["MEDIA", "Relations & campaigns"], ["CONTENT", profile.languages], ["DELIVERY", "Programmes & partners"]].map(([label, value]) => (
                      <div key={label} className="bg-white p-4 transition-colors duration-300 hover:bg-zinc-50">
                        <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-zinc-400">{label}</p>
                        <p className="mt-1.5 text-xs font-medium text-zinc-700">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 border-t border-zinc-200 pt-5">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Working toolkit</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {profile.toolkit.map((tool) => <span key={tool} className="border border-zinc-200 px-2 py-1 font-mono text-[10px] text-zinc-500">{tool}</span>)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-zinc-200 px-5 py-2.5 font-mono text-[10px] text-zinc-400">
                  <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 bg-emerald-500" />Field-informed</span>
                  <span>Evidence · Voice · Action</span>
                </div>
              </div>
              <div aria-hidden className="absolute -left-3 top-16 hidden animate-float items-center gap-2.5 border border-zinc-200 bg-white px-3.5 py-2.5 sm:flex lg:-left-10">
                <span className="flex h-7 w-7 items-center justify-center bg-zinc-100 text-zinc-900"><IconCheck className="h-4 w-4" /></span>
                <span><span className="block font-mono text-xs font-bold text-zinc-900">Bilingual</span><span className="block text-[10px] text-zinc-400">{profile.languages}</span></span>
              </div>
              <div aria-hidden className="absolute -right-3 bottom-16 hidden animate-float-slow items-center gap-2.5 border border-zinc-200 bg-white px-3.5 py-2.5 sm:flex lg:-right-8">
                <span className="flex h-7 w-7 items-center justify-center bg-zinc-900 text-white"><IconCheck className="h-4 w-4" /></span>
                <span><span className="block font-mono text-xs font-bold text-zinc-900">Field-ready</span><span className="block text-[10px] text-zinc-400">Research + reporting</span></span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative mt-20 sm:mt-24">
          <Reveal y={12}><p className="text-center font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-400"><AmbientText variant="eyebrow">Expertise across the programme cycle</AmbientText></p></Reveal>
          <Reveal delay={140} y={12}>
            <div className="marquee-mask marquee-paused relative mt-6 overflow-hidden py-1">
              <div className="marquee-track flex w-max animate-marquee">
                {[0, 1].map((half) => (
                  <div key={half} aria-hidden={half === 1} className="flex shrink-0 items-center gap-3 pr-3">
                    {profile.focusAreas.map((item) => <span key={item} className="hover-curtain-up cursor-default whitespace-nowrap border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-600">{item}</span>)}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
