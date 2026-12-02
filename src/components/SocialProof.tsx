import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import Spotlight from "./Spotlight";
import { useCountUp, useInView } from "@/hooks/useInView";
import { usePortfolio } from "@/content/PortfolioProvider";
import { cn } from "@/utils/cn";
import { IconBriefcase, IconUsers, type IconProps } from "./icons";

const ICONS: Record<string, (props: IconProps) => React.JSX.Element> = {
  users: IconUsers,
  briefcase: IconBriefcase,
};

function ImpactStat({
  value,
  suffix,
  label,
  note,
  icon,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  note: string;
  icon: string;
  delay: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const n = useCountUp(value, inView, 1900);
  const Icon = ICONS[icon] || IconUsers;
  return (
    <div ref={ref} className="h-full">
      <Spotlight className="card-hover group h-full border border-zinc-200 bg-white p-6 text-center sm:p-7">
        <span className="mx-auto flex h-10 w-10 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-900 transition-all duration-300 group-hover:border-zinc-900 group-hover:bg-zinc-900 group-hover:text-white">
          <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
        </span>
        <p className="mt-3.5 font-display text-4xl font-bold text-zinc-900">
          <AmbientText variant="sheen" delay={delay}>{`${n}${suffix}`}</AmbientText>
        </p>
        <p className="mt-1 text-sm font-semibold text-zinc-800">
          <AmbientText variant="breathe" delay={delay + 100}>{label}</AmbientText>
        </p>
        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400">{note}</p>
      </Spotlight>
    </div>
  );
}

export default function SocialProof() {
  const { content } = usePortfolio();
  const impact = content.impact;

  return (
    <section aria-labelledby="impact-heading" className="relative border-b border-zinc-200 bg-zinc-50 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal y={12}>
          <p id="impact-heading" className="text-center font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-zinc-400">
            <AmbientText variant="eyebrow">{impact.eyebrow}</AmbientText>
          </p>
        </Reveal>

        <Reveal delay={120} y={12}>
          <div className="marquee-mask marquee-paused relative mt-8 overflow-hidden py-1">
            <div className="marquee-track flex w-max animate-marquee-fast">
              {[0, 1].map((half) => (
                <div key={half} aria-hidden={half === 1} className="flex shrink-0 items-center gap-10 pr-10">
                  {impact.themes.map((theme) => (
                    <span key={theme} className="group flex cursor-default items-center gap-2.5 font-display text-base font-semibold text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:text-zinc-900">
                      <span aria-hidden className={cn("h-2 w-2 bg-current transition-transform duration-400 group-hover:rotate-90")} />
                      {theme}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {impact.stats.map((stat, index) => (
            <Reveal key={`${stat.label}-${index}`} delay={index * 110} y={14} className="h-full">
              <ImpactStat {...stat} delay={100 + index * 100} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
