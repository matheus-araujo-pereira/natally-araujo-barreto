import { ArrowUpRight } from "lucide-react";
import { natallyData, type RecommendationItem } from "@/data/natally";
import { LinkedInIcon } from "./Icons";

function RecommendationCard({
  item,
  featured = false,
}: {
  item: RecommendationItem;
  featured?: boolean;
}) {
  return (
    <article
      className={`flex h-full flex-col justify-between rounded-2xl border bg-surface p-6 transition-colors hover:border-gold/75 sm:p-7 ${
        featured ? "border-gold/55" : "border-border-soft"
      }`}
    >
      <div>
        {/* Top Row: Subtle Quote Marker + Date */}
        <div className="flex items-center justify-between gap-4">
          <span
            aria-hidden="true"
            className="font-display text-3xl font-semibold leading-none text-gold/65 select-none"
          >
            “
          </span>
          <span className="text-[11px] font-medium tracking-wide text-taupe">
            {item.date}
          </span>
        </div>

        <p className="mt-2 font-display text-[16px] font-semibold leading-snug text-espresso">
          {item.highlight}
        </p>

        <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-taupe">
          {item.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Author Attribution */}
      <footer className="mt-6 flex items-start gap-3.5 border-t border-border-soft/80 pt-5">
        <div
          aria-hidden="true"
          className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-sand font-display text-xs font-semibold text-marsala"
        >
          {item.initials}
        </div>
        <div className="min-w-0">
          <p className="font-display text-[15px] font-semibold leading-tight text-espresso">
            {item.author}
          </p>
          <p className="mt-1 text-xs font-medium leading-snug text-marsala/90">
            {item.role}
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-taupe">
            {item.relationship}
          </p>
        </div>
      </footer>
    </article>
  );
}

export function RecommendationsSection() {
  const { recommendations, contacts } = natallyData;
  const featuredItems = recommendations.items.filter((item) => item.featured);
  const otherItems = recommendations.items.filter((item) => !item.featured);

  return (
    <section
      id="recomendacoes"
      aria-labelledby="recomendacoes-heading"
      className="bg-ivory py-18 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-marsala">
              {recommendations.eyebrow}
            </p>
            <h2
              id="recomendacoes-heading"
              className="mt-3 font-display text-2xl font-semibold leading-[1.18] tracking-[-0.02em] text-espresso sm:text-3xl lg:text-[2.15rem]"
            >
              {recommendations.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-taupe sm:text-[15px]">
              {recommendations.intro}
            </p>
          </div>

          <a
            href={contacts.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border-soft bg-surface px-4 py-2 text-xs font-medium text-espresso transition-colors hover:border-marsala/50 hover:text-marsala"
          >
            <LinkedInIcon className="h-3.5 w-3.5 text-marsala" />
            {recommendations.sourceNote}
            <ArrowUpRight className="h-3.5 w-3.5 text-taupe" aria-hidden="true" />
          </a>
        </div>

        {/* Top Row: 2 Detailed Recommendations */}
        <div className="mt-11 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredItems.map((item) => (
            <RecommendationCard key={item.id} item={item} featured />
          ))}
        </div>

        {/* Bottom Row: 3 Balanced Recommendations */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherItems.map((item) => (
            <RecommendationCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
