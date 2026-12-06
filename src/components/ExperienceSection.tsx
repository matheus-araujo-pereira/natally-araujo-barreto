import { Calendar, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { natallyData } from "@/data/natally";

export function ExperienceSection() {
  const { experiences } = natallyData;

  return (
    <section
      id="trajetoria"
      aria-labelledby="trajetoria-heading"
      className="bg-ivory py-18 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-marsala">
              {experiences.eyebrow}
            </p>
            <h2
              id="trajetoria-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-[1.1] tracking-tight text-espresso sm:text-4xl lg:text-[2.65rem]"
            >
              {experiences.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-taupe sm:text-[15px]">
            {experiences.intro}
          </p>
        </div>

        {/* Vertical Editorial Timeline */}
        <div className="relative mt-12 space-y-8 sm:mt-14">
          {/* Continuous Vertical Rail (desktop/tablet) */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-4 hidden w-px bg-border-soft md:block"
          />

          {experiences.items.map((item) => {
            const isCompactPillList = item.id === "expro";
            const useTwoColumnBullets = item.achievements.length >= 8;

            return (
              <div key={item.id} className="relative md:pl-14">
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className={`absolute top-8 left-4 hidden -translate-x-1/2 items-center justify-center rounded-full md:flex ${
                    item.isCurrent
                      ? "h-5 w-5 border border-gold bg-ivory shadow-[0_0_0_4px_rgba(182,137,91,0.12)]"
                      : "h-3.5 w-3.5 border border-gold bg-surface"
                  }`}
                >
                  {item.isCurrent && (
                    <span className="h-2 w-2 rounded-full bg-marsala" />
                  )}
                </div>

                {/* Experience Card */}
                <article
                  className={`rounded-2xl border bg-surface p-6 transition-colors sm:p-8 ${
                    item.isCurrent
                      ? "border-gold/75 shadow-[0_18px_42px_-28px_rgba(36,28,25,0.2)]"
                      : "border-border-soft hover:border-gold/60"
                  }`}
                >
                  {/* Header Row */}
                  <div className="flex flex-col justify-between gap-4 border-b border-border-soft/80 pb-5 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-marsala">
                          {item.company}
                        </span>
                        <span className="text-[11px] font-medium text-taupe">
                          · {item.employmentType}
                        </span>

                        {item.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-marsala/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-marsala">
                            <span className="h-1.5 w-1.5 rounded-full bg-marsala" />
                            O momento
                          </span>
                        )}

                        {item.sageBadge && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-sage/30 bg-sage/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.06em] text-sage">
                            <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                            {item.sageBadge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-espresso sm:text-[1.75rem]">
                        {item.role}
                      </h3>
                    </div>

                    {/* Period, Duration & Location */}
                    <div className="flex flex-col items-start gap-1 text-xs font-medium text-taupe sm:items-end sm:text-right">
                      <span className="inline-flex items-center gap-1.5 text-espresso">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                        <span>
                          {item.period} · {item.duration}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-taupe">
                        <MapPin className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Optional Executive Summary */}
                  {item.summary && (
                    <p className="mt-5 text-[15px] leading-relaxed text-taupe">
                      {item.summary}
                    </p>
                  )}

                  {/* Achievements / Practice Fronts */}
                  {isCompactPillList ? (
                    <div className="mt-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold">
                        Frentes de atuação
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {item.achievements.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-center gap-2.5 rounded-xl border border-border-soft bg-ivory/80 px-3.5 py-2.5 text-sm font-medium text-espresso"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                            />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <ul
                      className={`mt-5 ${
                        useTwoColumnBullets
                          ? "grid grid-cols-1 gap-x-8 gap-y-2.5 md:grid-cols-2"
                          : "space-y-2.5"
                      }`}
                    >
                      {item.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex items-start gap-3 text-sm leading-relaxed text-taupe"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                          />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Skills Highlight Callout */}
                  {item.skillsHighlight && (
                    <div className="mt-5 flex items-start gap-2 rounded-xl border border-border-soft/80 bg-ivory/80 px-4 py-2.5 text-xs font-medium text-espresso">
                      <Sparkles
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>{item.skillsHighlight}</span>
                    </div>
                  )}

                  {/* Focus Areas */}
                  <div className="mt-5 flex flex-wrap gap-2 pt-1">
                    {item.focusAreas.map((area) => {
                      const isSage =
                        area.includes("GPTW") || area.includes("LATAM");
                      return (
                        <span
                          key={area}
                          className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                            isSage
                              ? "border border-sage/30 bg-sage/10 text-sage"
                              : "border border-border-soft bg-sand text-espresso/85"
                          }`}
                        >
                          {area}
                        </span>
                      );
                    })}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
