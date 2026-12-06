import Image from "next/image";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { natallyData } from "@/data/natally";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./Icons";

export function HeroSection() {
  const { profile, contacts, digitalPresence } = natallyData;
  const hasWhatsApp = Boolean(contacts.whatsapp?.url);
  const hasInstagram = Boolean(contacts.instagram?.url);

  return (
    <section
      id="inicio"
      className="editorial-paper relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* Top Seal & Location Row */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/30 bg-sage/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-sage">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {profile.gptwBadge.fullLabel}
              </span>
              <span className="hidden h-3.5 w-px bg-gold/60 sm:inline-block" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-taupe">
                <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {profile.location}
              </span>
            </div>

            {/* Executive Name & Pronouns */}
            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h1 className="font-serif text-5xl font-semibold tracking-tight text-espresso sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]">
                {profile.name}
              </h1>
              <span className="font-serif text-lg italic text-taupe sm:text-xl">
                ({profile.pronouns})
              </span>
            </div>

            {/* Matte Gold Hairline */}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-[1.5px] w-14 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-marsala">
                {profile.currentRole} · RH Estratégico &amp; DHO
              </span>
            </div>

            {/* Editorial Statement */}
            <p className="mt-5 font-serif text-2xl italic leading-snug text-espresso/90 sm:text-[1.85rem]">
              “{profile.heroStatement}”
            </p>

            {/* Full Positioning Specialties */}
            <p
              aria-label="Posicionamento profissional"
              className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium leading-relaxed text-espresso/85 sm:text-sm"
            >
              {profile.positioningItems.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  <span>{item}</span>
                  {idx < profile.positioningItems.length - 1 && (
                    <span
                      className="h-1 w-1 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                  )}
                </span>
              ))}
            </p>

            {/* Executive Summary */}
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-taupe sm:text-base">
              {profile.heroSummary}
            </p>

            {/* Primary & Direct Channel Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contato"
                className="inline-flex items-center gap-2 rounded-full bg-marsala px-6 py-3 text-sm font-medium tracking-wide text-white shadow-[0_8px_24px_-12px_rgba(158,71,71,0.75)] transition-all hover:bg-marsala-hover hover:-translate-y-0.5"
              >
                Conversar com Natally
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={contacts.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface px-5 py-3 text-sm font-medium text-espresso transition-all hover:border-marsala/50 hover:text-marsala"
              >
                <LinkedInIcon className="h-4 w-4 text-marsala" />
                LinkedIn
              </a>

              {hasWhatsApp && contacts.whatsapp && (
                <a
                  href={contacts.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface px-5 py-3 text-sm font-medium text-espresso transition-all hover:border-marsala/50 hover:text-marsala"
                >
                  <WhatsAppIcon className="h-4 w-4 text-marsala" />
                  WhatsApp
                </a>
              )}

              {hasInstagram && contacts.instagram && (
                <a
                  href={contacts.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface px-4 py-3 text-sm font-medium text-taupe transition-all hover:border-marsala/50 hover:text-marsala"
                  aria-label={`Instagram ${contacts.instagram.handle}`}
                >
                  <InstagramIcon className="h-4 w-4 text-marsala" />
                  <span className="hidden sm:inline">{contacts.instagram.handle}</span>
                </a>
              )}
            </div>
          </div>

          {/* Framed Portrait Column */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[300px] sm:max-w-[348px]">
              {/* Offset Matte Gold Editorial Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-[26px] border border-gold/70"
              />
              {/* Subtle Warm Backing Layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -left-3 h-24 w-24 rounded-tl-[26px] border-t border-l border-gold/55"
              />

              {/* Portrait Container */}
              <div className="relative overflow-hidden rounded-[24px] border border-border-soft bg-sand shadow-[0_24px_56px_-28px_rgba(36,28,25,0.28)]">
                <div className="relative aspect-[4/4.35] w-full">
                  <Image
                    src={profile.photo.src}
                    alt={profile.photo.alt}
                    fill
                    priority
                    sizes="(max-width: 640px) 300px, 348px"
                    className="object-cover object-top"
                  />
                  {/* Delicate inner matte gold hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-[16px] border border-gold/30"
                  />
                </div>

                {/* Integrated Editorial Caption Bar (keeps face 100% unobstructed) */}
                <div className="flex items-center justify-between gap-3 border-t border-border-soft bg-surface/95 px-4 py-3.5 backdrop-blur-xs">
                  <div>
                    <p className="font-serif text-base font-semibold leading-tight text-espresso">
                      {profile.currentRole} · {profile.currentCompany}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium tracking-wide text-taupe">
                      Operações Nordeste &amp; Projetos LATAM
                    </p>
                  </div>
                  <span
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-sage/30 bg-sage/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-sage"
                    title="Certificação Great Place to Work LATAM"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                    GPTW
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Digital Presence & Authority Strip */}
        <div className="mt-14 border-t border-border-soft pt-8 lg:mt-18">
          <dl className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
            {digitalPresence.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col justify-between rounded-2xl border border-border-soft/80 bg-surface/85 px-5 py-4 transition-colors hover:border-gold/70"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-[0.15em] text-taupe">
                  {metric.label}
                </dt>
                <dd
                  className={`mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-[2rem] ${
                    metric.isSageBadge ? "text-sage" : "text-espresso"
                  }`}
                >
                  {metric.value}
                </dd>
                {metric.detail && (
                  <p className="mt-1 text-xs leading-relaxed text-taupe">
                    {metric.detail}
                  </p>
                )}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
