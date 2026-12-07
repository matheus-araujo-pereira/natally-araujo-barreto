import { Award, BookOpen, CheckCircle2, Globe2, GraduationCap, Sparkles } from "lucide-react";
import { natallyData } from "@/data/natally";

export function CredentialsSection() {
  const { education, certifications, keyCompetencies, languages } = natallyData;
  const postgraduate = education.academic.slice(0, 2);
  const undergraduate = education.academic[2];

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
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-marsala">
              {education.eyebrow}
            </p>
            <h2
              id="formacao-heading"
              className="mt-3 font-display text-2xl font-semibold leading-[1.18] tracking-[-0.02em] text-espresso sm:text-3xl lg:text-[2.15rem]"
            >
              {education.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-taupe sm:text-[15px]">
            {education.intro}
          </p>
        </div>

        {/* Block 1: Formação Acadêmica */}
        <div className="mt-11">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-taupe">
            <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Formação Acadêmica</span>
          </div>

          {/* MBA & Especialização DEI */}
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

                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-espresso sm:text-[1.2rem]">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-gold">
                    {item.institution}
                  </p>
                </div>

                {item.modules && item.modules.length > 0 && (
                  <div className="mt-5 border-t border-border-soft/75 pt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-taupe">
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

          {/* Graduação (Faculdade Jardins) */}
          {undergraduate && (
            <article className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-border-soft bg-surface p-6 transition-colors hover:border-gold/60 sm:flex-row sm:items-center sm:px-7">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-marsala">
                  {undergraduate.category}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-espresso">
                  {undergraduate.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-gold">
                  {undergraduate.institution}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-border-soft bg-ivory px-3.5 py-1.5 text-xs font-medium text-taupe">
                {undergraduate.period}
              </span>
            </article>
          )}
        </div>

        {/* Block 2: Certificações & Formações Especializadas (Dedicated Highlight) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Certificações (6 focused items) */}
          <div className="rounded-2xl border border-gold/55 bg-surface p-6 sm:p-7 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala">
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-espresso">
                  Certificações
                </h3>
                <p className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                  Qualificações e cursos de especialização
                </p>
              </div>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <li
                  key={cert.id}
                  className="flex items-start gap-2.5 rounded-xl border border-border-soft/85 bg-ivory/75 p-3.5 transition-colors hover:border-gold/70"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-marsala"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[13px] font-semibold leading-snug text-espresso">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-gold">
                      {cert.issuerOrArea}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Formações em Análise Comportamental & Coaching */}
          <div className="flex flex-col justify-between rounded-2xl border border-border-soft bg-surface p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-9.5 w-9.5 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-espresso">
                    Formações Complementares
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                    Análise Comportamental &amp; Coaching
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {education.complementary.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-border-soft/85 bg-ivory/75 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-marsala">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-medium text-taupe">
                        {item.period}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-[15px] font-semibold leading-snug text-espresso">
                      {item.degree}
                    </h4>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-gold">
                        {item.institution}
                      </span>
                      {item.grade && (
                        <span className="rounded-full border border-gold/45 bg-surface px-2.5 py-0.5 text-[11px] font-medium text-espresso">
                          {item.grade}
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Block 3: Competências & Idiomas (Clean, concise, zero filler) */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Competências */}
          <div className="rounded-2xl border border-border-soft bg-surface p-6 sm:p-7 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-espresso">
                  Competências-chave
                </h3>
                <p className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                  Áreas de domínio
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {keyCompetencies.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border-soft bg-ivory px-3.5 py-1.5 text-xs font-medium text-espresso transition-colors hover:border-gold/70"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Idiomas */}
          <div className="rounded-2xl border border-border-soft bg-surface p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-espresso">
                  Idiomas
                </h3>
                <p className="text-[11px] uppercase tracking-[0.14em] text-taupe">
                  Comunicação
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-4">
              {languages.map((lang) => (
                <li key={lang.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-espresso">
                      {lang.name}
                    </span>
                    <span className="text-xs text-taupe">{lang.level}</span>
                  </div>
                  <div
                    className="mt-1.5 flex items-center gap-1.5"
                    aria-hidden="true"
                  >
                    {[1, 2, 3, 4].map((step) => (
                      <span
                        key={step}
                        className={`h-1 flex-1 rounded-full ${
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
        </div>
      </div>
    </section>
  );
}
