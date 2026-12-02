import { useEffect, useMemo, useState } from "react";
import Reveal from "./Reveal";
import AmbientText from "./AmbientText";
import SectionHeading from "./SectionHeading";
import Spotlight from "./Spotlight";
import Tilt from "./Tilt";
import { usePortfolio, type PortfolioPost } from "@/content/PortfolioProvider";
import { cn } from "@/utils/cn";
import { IconArrowUpRight, IconClose } from "./icons";

type PostType = "blog" | "case-study" | "success-story";
type Filter = "all" | PostType;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All insights" },
  { id: "blog", label: "Blog" },
  { id: "case-study", label: "Case studies" },
  { id: "success-story", label: "Success stories" },
];

const TYPE_LABELS: Record<PostType, string> = {
  blog: "Blog",
  "case-study": "Case study",
  "success-story": "Success story",
};

function postParagraphs(post: PortfolioPost | AdminCompatiblePost) {
  return Array.isArray(post.content) ? post.content : String(post.content || "").split(/\n\s*\n/).filter(Boolean);
}

export default function Insights() {
  const { content } = usePortfolio();
  const posts = content.posts as PortfolioPost[];
  const [filter, setFilter] = useState<Filter>("all");
  const [activePost, setActivePost] = useState<PortfolioPost | null>(null);

  const filtered = useMemo(
    () => posts.filter((post) => post.status === "published" && (filter === "all" || post.type === filter)),
    [posts, filter]
  );

  useEffect(() => {
    if (!activePost) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePost(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activePost]);

  return (
    <section id="insights" aria-labelledby="insights-heading" className="relative border-t border-zinc-200 bg-zinc-50 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="insights-heading"
          eyebrow="03 · Insights & field notes"
          title={
            <>
              Learning, evidence <span className="text-zinc-400">and stories from the field</span>
            </>
          }
          description="A selection of field reflections, case studies and success stories drawn from documented professional experience."
        />

        <Reveal y={12}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-zinc-200 py-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter insights by type">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    "border px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors",
                    filter === item.id
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-900 hover:text-zinc-900"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
              {filtered.length} published {filtered.length === 1 ? "entry" : "entries"}
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, index) => (
            <Reveal key={post.slug} delay={(index % 3) * 90} y={16} className="h-full">
              <Tilt className="h-full" max={2.4}>
                <Spotlight className="card-hover glass group flex h-full flex-col p-6">
                  <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-400">
                    <span className="border border-zinc-200 px-2 py-1">{TYPE_LABELS[post.type as PostType]}</span>
                    <time dateTime={post.date}>{post.date}</time>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-zinc-900">
                    <AmbientText variant="sheen" delay={80 + (index % 3) * 70}>
                      {post.title}
                    </AmbientText>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-500">{post.excerpt}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span key={tag} className="border border-zinc-200 px-2 py-1 font-mono text-[9px] text-zinc-400">{tag}</span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="group/read mt-6 inline-flex items-center gap-2 self-start border-b border-zinc-300 pb-1 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-900"
                  >
                    Read full {post.type === "blog" ? "article" : "story"}
                    <IconArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/read:-translate-y-0.5 group-hover/read:translate-x-0.5" />
                  </button>
                </Spotlight>
              </Tilt>
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-6 border border-zinc-200 bg-white p-10 text-center">
            <p className="font-display text-lg font-semibold text-zinc-900">No published entries in this category yet.</p>
            <p className="mt-2 text-sm text-zinc-500">Choose another category to explore the available entries.</p>
          </div>
        )}
      </div>

      {activePost && (
        <div className="fixed inset-0 z-[220] flex items-center justify-center p-4 sm:p-8" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActivePost(null); }}>
          <button type="button" aria-label="Close article" onClick={() => setActivePost(null)} className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" />
          <article role="dialog" aria-modal="true" aria-labelledby="article-title" className="palette-in relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-zinc-300 bg-white">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-200 bg-white px-6 py-4 sm:px-9">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">{TYPE_LABELS[activePost.type as PostType]} · {activePost.date}</span>
              <button type="button" autoFocus onClick={() => setActivePost(null)} aria-label="Close article" className="hover-curtain flex h-9 w-9 items-center justify-center border border-zinc-200 text-zinc-600"><IconClose className="h-4 w-4" /></button>
            </div>
            <div className="px-6 py-8 sm:px-9 sm:py-10">
              <h2 id="article-title" className="font-display text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl">{activePost.title}</h2>
              <p className="mt-5 border-l-2 border-zinc-900 pl-4 text-base leading-relaxed text-zinc-500">{activePost.excerpt}</p>
              <div className="mt-8 space-y-5">
                {postParagraphs(activePost).map((paragraph, index) => (
                  <p key={index} className="text-[15px] leading-8 text-zinc-600">{paragraph}</p>
                ))}
              </div>
              <div className="mt-9 flex flex-wrap gap-2 border-t border-zinc-200 pt-6">
                {activePost.tags.map((tag) => <span key={tag} className="border border-zinc-200 px-2.5 py-1 font-mono text-[10px] text-zinc-500">{tag}</span>)}
              </div>
              <a href={`mailto:${content.profile.email}?subject=${encodeURIComponent(`Discussion about: ${activePost.title}`)}`} className="btn-shine mt-8 inline-flex items-center gap-2 bg-zinc-900 px-5 py-3 text-sm font-semibold text-white">
                Discuss this topic <IconArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
