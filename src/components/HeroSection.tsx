import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { natallyData } from "@/data/natally";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./Icons";

export function HeroSection() {
  const { profile, contacts, digitalPresence } = natallyData;
  const hasWhatsApp = Boolean(contacts.whatsapp?.url);
  const hasInstagram = Boolean(contacts.instagram?.url);

  return (
    <section
      id="inicio"
      className="editorial-paper relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* Discreet Role & Location Row */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-border-soft bg-surface px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-marsala">
                {profile.currentRole} · {profile.currentCompany}
              </span>
              <span
                className="hidden h-3.5 w-px bg-gold/60 sm:inline-block"
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-taupe">
                <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {profile.location}
              </span>
            </div>

            {/* Name & Pronouns */}
            <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="font-display text-4xl font-semibold tracking-[-0.025em] text-espresso sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                {profile.name}
              </h1>
              <span className="text-sm font-normal text-taupe sm:text-base">
                ({profile.pronouns})
              </span>
            </div>

            {/* Subtle Matte Gold Hairline */}
            <div className="mt-5 flex items-center gap-3">
              <span className="h-[1.5px] w-12 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-marsala">
                RH Estratégico &amp; DHO
              </span>
            </div>

            {/* Refined Statement */}
            <p className="mt-5 font-display text-xl font-medium leading-snug tracking-[-0.01em] text-espresso/95 sm:text-[1.45rem]">
              {profile.heroStatement}
            </p>

            {/* Positioning Specialties */}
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
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-taupe sm:text-[15.5px]">
              {profile.heroSummary}
            </p>

            {/* Primary & Direct Channel Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a
                href="#contato"
                className="inline-flex items-center gap-2 rounded-full bg-marsala px-5 py-2.5 text-sm font-medium tracking-wide text-white shadow-[0_8px_22px_-12px_rgba(158,71,71,0.7)] transition-all hover:bg-marsala-hover hover:-translate-y-0.5"
              >
                Conversar com Natally
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={contacts.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:border-marsala/50 hover:text-marsala"
              >
                <LinkedInIcon className="h-4 w-4 text-marsala" />
                LinkedIn
              </a>

              {hasWhatsApp && contacts.whatsapp && (
                <a
                  href={contacts.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:border-marsala/50 hover:text-marsala"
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
                  className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface px-4 py-2.5 text-sm font-medium text-taupe transition-colors hover:border-marsala/50 hover:text-marsala"
                  aria-label={`Instagram ${contacts.instagram.handle}`}
                >
                  <InstagramIcon className="h-4 w-4 text-marsala" />
                  <span>Instagram</span>
                </a>
              )}
            </div>
          </div>

          {/* Framed Portrait Column (3:4 matching 1086x1448) */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[290px] sm:max-w-[330px]">
              {/* Offset Matte Gold Editorial Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-[24px] border border-gold/65"
              />
              {/* Subtle Corner Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -left-2.5 h-20 w-20 rounded-tl-[24px] border-t border-l border-gold/50"
              />

              {/* Portrait Container */}
              <div className="relative overflow-hidden rounded-[22px] border border-border-soft bg-sand shadow-[0_22px_52px_-28px_rgba(36,28,25,0.24)]">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={profile.photo.src}
                    alt={profile.photo.alt}
                    fill
                    priority
                    sizes="(max-width: 640px) 290px, 330px"
                    className="object-cover object-top"
                  />
                  {/* Delicate inner matte gold hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-[14px] border border-gold/25"
                  />
                </div>

                {/* Clean Minimal Caption Bar */}
                <div className="border-t border-border-soft bg-surface/95 px-4 py-3.5 backdrop-blur-xs">
                  <p className="font-display text-sm font-semibold leading-tight text-espresso">
                    {profile.currentRole} · {profile.currentCompany}
                  </p>
                  <p className="mt-0.5 text-xs text-taupe">
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Refined Executive Highlights Strip */}
        <div className="mt-14 border-t border-border-soft pt-8 lg:mt-16">
          <dl className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {digitalPresence.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col justify-between rounded-2xl border border-border-soft/80 bg-surface/90 px-5 py-4 transition-colors hover:border-gold/70"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-taupe">
                  {metric.label}
                </dt>
                <dd className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-espresso sm:text-[1.65rem]">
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
