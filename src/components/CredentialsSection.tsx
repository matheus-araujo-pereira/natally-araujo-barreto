import { Award, BookOpen, Globe2, Sparkles } from "lucide-react";
import { natallyData } from "@/data/natally";

export function CredentialsSection() {
  const { education, certifications, keyCompetencies, languages } = natallyData;
  const postgraduate = education.items.slice(0, 2);
  const foundational = education.items.slice(2);

  return (
    <section
      id="formacao"
      aria-labelledby="formacao-heading"
      className="border-y border-border-soft/80 bg-sand py-18 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-marsala">
              {education.eyebrow}
            </p>
            <h2
              id="formacao-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-[1.1] tracking-tight text-espresso sm:text-4xl lg:text-[2.65rem]"
            >
              {education.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-taupe sm:text-[15px]">
            {education.intro}
          </p>
        </div>

        {/* Academic Education Subsection */}
        <div className="mt-12">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-taupe">
            <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Formação Acadêmica</span>
          </div>

          {/* Top Row: MBA (9 modules) & Especialização DEI (8 modules) */}
          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {postgraduate.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-gold/55 bg-surface p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-border-soft bg-ivory px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-marsala">
                      {item.category}
                    </span>
                    <span className="text-xs font-medium text-taupe">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-espresso">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-gold">
                    {item.institution}
                  </p>
                </div>

                {item.modules && item.modules.length > 0 && (
                  <div className="mt-5 border-t border-border-soft/75 pt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-taupe">
                      Módulos e tópicos estudados
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
                      {item.modules.map((mod) => (
                        <li
                          key={mod}
                          className="flex items-start gap-2 text-xs leading-relaxed text-taupe"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold/80"
                          />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Bottom Row: Graduação, Analista Comportamental Profiler & IBC Coaching */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {foundational.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-border-soft bg-surface p-6 transition-colors hover:border-gold/60"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-marsala">
                      {item.category}
                    </span>
                    <span className="text-xs font-medium text-taupe">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-espresso">
                    {item.degree}
                  </h3>
                  {item.grade && (
                    <span className="mt-3 inline-flex items-center rounded-full border border-gold/45 bg-ivory px-2.5 py-0.5 text-[11px] font-medium text-espresso">
                      {item.grade}
                    </span>
                  )}
                </div>
                <p className="mt-5 border-t border-border-soft/70 pt-3 text-xs font-semibold tracking-wide text-gold">
                  {item.institution}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Certifications, Key Competencies & Languages Band */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Certifications */}
          <div className="rounded-2xl border border-border-soft bg-surface p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala">
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-espresso">
                  Certificações
                </h3>
                <p className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                  Atualização contínua
                </p>
              </div>
            </div>

            <ul className="mt-6 divide-y divide-border-soft/75">
              {certifications.map((cert) => (
                <li key={cert.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm font-medium leading-snug text-espresso">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-[11px] font-medium tracking-wide text-gold">
                    {cert.category}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Competencies */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-soft bg-surface p-6 sm:p-7 lg:col-span-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-espresso">
                    Competências-chave
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                    Domínio estratégico
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {keyCompetencies.map((skill) => {
                  const isGptw = skill.includes("GPTW");
                  return (
                    <span
                      key={skill}
                      className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                        isGptw
                          ? "border border-sage/30 bg-sage/10 text-sage"
                          : "border border-border-soft bg-ivory text-espresso hover:border-gold/70"
                      }`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>

            <p className="mt-6 border-t border-border-soft/75 pt-4 text-xs leading-relaxed text-taupe">
              Combinação de rigor metodológico em DHO e análise comportamental
              com sensibilidade para cultura organizacional e liderança.
            </p>
          </div>

          {/* Languages */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-soft bg-surface p-6 sm:p-7 lg:col-span-3">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala">
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-espresso">
                    Idiomas
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                    Comunicação
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-5">
                {languages.map((lang) => (
                  <li key={lang.id}>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-espresso">
                        {lang.name}
                      </span>
                      <span className="text-xs font-medium text-taupe">
                        {lang.level}
                      </span>
                    </div>
                    <div
                      className="mt-2 flex items-center gap-1.5"
                      aria-hidden="true"
                    >
                      {[1, 2, 3, 4].map((step) => (
                        <span
                          key={step}
                          className={`h-1.5 flex-1 rounded-full ${
                            step <= lang.proficiencySteps
                              ? "bg-gold"
                              : "bg-border-soft"
                          }`}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 border-t border-border-soft/75 pt-4 text-[11px] leading-relaxed text-taupe">
              Em evolução contínua para atuação em projetos multinacionais e
              interlocução LATAM.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
