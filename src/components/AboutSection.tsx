import { natallyData } from "@/data/natally";

export function AboutSection() {
  const { about, profile } = natallyData;

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="border-t border-border-soft/80 bg-surface py-18 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-marsala">
                {about.eyebrow}
              </p>
              <h2
                id="sobre-heading"
                className="mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-espresso sm:text-4xl"
              >
                {about.title}
              </h2>

              {/* Editorial Pull-Quote */}
              <figure className="mt-7 rounded-2xl border border-border-soft bg-sand p-6 sm:p-7">
                <blockquote className="border-l-2 border-gold pl-4 font-serif text-xl italic leading-relaxed text-espresso sm:text-[1.4rem]">
                  “{about.quote}”
                </blockquote>
                <figcaption className="mt-4 pl-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-taupe">
                  {about.quoteAttribution}
                </figcaption>
              </figure>

              {/* Credentials Snapshot */}
              <dl className="mt-7 divide-y divide-border-soft/80 rounded-2xl border border-border-soft bg-ivory/75 px-5 py-2">
                {about.credentialsSummary.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                      {item.label}
                    </dt>
                    <dd className="text-xs font-medium text-espresso sm:text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7 lg:pt-6">
            <div className="space-y-6 text-[15.5px] leading-[1.85] text-taupe sm:text-[16.5px]">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? "text-base font-medium leading-[1.8] text-espresso sm:text-[18px]"
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Subtle Editorial Signature */}
            <div className="mt-10 flex items-center gap-4 border-t border-border-soft pt-6">
              <span className="h-[1px] w-10 bg-gold" aria-hidden="true" />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-serif text-2xl italic text-espresso">
                  {profile.name}
                </span>
                <span className="text-xs font-medium tracking-wide text-taupe">
                  {profile.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
