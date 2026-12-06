import { natallyData } from "@/data/natally";
import { PillarIcon } from "./Icons";

export function PillarsSection() {
  const { pillars } = natallyData;

  return (
    <section
      id="atuacao"
      aria-labelledby="atuacao-heading"
      className="border-y border-border-soft/80 bg-sand py-18 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-marsala">
              {pillars.eyebrow}
            </p>
            <h2
              id="atuacao-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-[1.1] tracking-tight text-espresso sm:text-4xl lg:text-[2.65rem]"
            >
              {pillars.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-taupe sm:text-[15px]">
            {pillars.intro}
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.items.map((pillar) => (
            <article
              key={pillar.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-border-soft bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/80 hover:shadow-[0_18px_40px_-28px_rgba(36,28,25,0.22)] sm:p-7"
            >
              <div>
                {/* Card Top Meta Row */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala transition-colors group-hover:border-gold/60 group-hover:bg-sand">
                      <PillarIcon icon={pillar.icon} className="h-[19px] w-[19px]" />
                    </span>
                    <span className="font-serif text-2xl font-medium text-gold">
                      {pillar.number}
                    </span>
                  </div>

                  {pillar.sageTag && (
                    <span className="inline-flex items-center rounded-full border border-sage/30 bg-sage/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-sage">
                      {pillar.sageTag}
                    </span>
                  )}
                </div>

                {/* Title & Subtitle */}
                <h3 className="mt-5 font-serif text-[1.45rem] font-semibold leading-snug text-espresso">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-wide text-marsala/90">
                  {pillar.subtitle}
                </p>

                {/* Description */}
                <p className="mt-3.5 text-sm leading-relaxed text-taupe">
                  {pillar.description}
                </p>
              </div>

              {/* Highlights Tags */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-border-soft/75 pt-4">
                {pillar.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border-soft bg-ivory px-2.5 py-1 text-[11px] font-medium text-taupe"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
