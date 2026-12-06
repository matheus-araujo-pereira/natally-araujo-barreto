"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { natallyData } from "@/data/natally";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./Icons";

export function ContactSection() {
  const { contactSection, contacts, profile } = natallyData;
  const hasWhatsApp = Boolean(contacts.whatsapp?.url);
  const hasInstagram = Boolean(contacts.instagram?.url);

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function copyToClipboard(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  async function handleCopyEmail() {
    const ok = await copyToClipboard(contacts.email);
    if (ok) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    }
  }

  function buildMessageBody(): string {
    const greeting = `Olá, ${profile.firstName}!`;
    const senderLine = name.trim() ? `Meu nome é ${name.trim()}.` : "";
    const subjectLine = subject.trim() ? `Assunto: ${subject.trim()}` : "";
    const bodyText =
      message.trim() ||
      "Gostaria de iniciar uma conversa profissional com você.";

    return [greeting, senderLine, subjectLine, "", bodyText]
      .filter((line, idx, arr) => {
        if (line !== "") return true;
        return idx > 0 && arr[idx - 1] !== "";
      })
      .join("\n");
  }

  function handleEmailSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const resolvedSubject =
      subject.trim() || `Contato via site — ${name.trim() || "Apresentação"}`;
    const body = buildMessageBody();
    const mailtoUrl = `mailto:${contacts.email}?subject=${encodeURIComponent(
      resolvedSubject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setFeedback(
      "Seu aplicativo de e-mail foi aberto com a mensagem pronta. Se preferir, copie o e-mail ou envie pelo WhatsApp."
    );
  }

  function handleWhatsAppSend() {
    if (!contacts.whatsapp?.url) return;
    const text = buildMessageBody();
    const separator = contacts.whatsapp.url.includes("?") ? "&" : "?";
    const waUrl = `${contacts.whatsapp.url}${separator}text=${encodeURIComponent(
      text
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setFeedback("Conversa preparada no WhatsApp em uma nova aba.");
  }

  async function handleCopyDraft() {
    const resolvedSubject = subject.trim() || "Contato profissional";
    const formatted = `Para: ${contacts.email}\nAssunto: ${resolvedSubject}\n\n${buildMessageBody()}`;
    const ok = await copyToClipboard(formatted);
    if (ok) {
      setCopiedDraft(true);
      setFeedback("E-mail e rascunho da mensagem copiados para a área de transferência.");
      setTimeout(() => setCopiedDraft(false), 2600);
    }
  }

  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="editorial-paper border-t border-border-soft bg-sand py-18 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Invite & Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-marsala">
              {contactSection.eyebrow}
            </p>
            <h2
              id="contato-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-[1.1] tracking-tight text-espresso sm:text-4xl lg:text-[2.65rem]"
            >
              {contactSection.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-[15.5px]">
              {contactSection.intro}
            </p>

            <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-taupe">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {contactSection.availabilityNote}
            </p>

            {/* Quick Action Channel Cards */}
            <div className="mt-8 space-y-3">
              {/* E-mail Card with Quick Copy */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-border-soft bg-surface p-4 transition-colors hover:border-gold/75">
                <a
                  href={`mailto:${contacts.email}`}
                  className="flex min-w-0 items-center gap-3.5 focus:outline-none"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-taupe">
                      E-mail direto
                    </span>
                    <span className="block truncate text-sm font-medium text-espresso">
                      {contacts.email}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar endereço de e-mail"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border-soft bg-ivory px-3 py-1.5 text-xs font-medium text-espresso transition-colors hover:border-marsala/50 hover:text-marsala"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                      <span className="text-sage">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              {/* WhatsApp Card (rendered only when populated) */}
              {hasWhatsApp && contacts.whatsapp && (
                <a
                  href={contacts.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border-soft bg-surface p-4 transition-colors hover:border-gold/75"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala transition-colors group-hover:bg-sand">
                      <WhatsAppIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-taupe">
                        {contacts.whatsapp.label}
                      </span>
                      <span className="block text-sm font-medium text-espresso">
                        {contacts.whatsapp.display}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-taupe transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-marsala"
                    aria-hidden="true"
                  />
                </a>
              )}

              {/* LinkedIn Card */}
              <a
                href={contacts.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border-soft bg-surface p-4 transition-colors hover:border-gold/75"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala transition-colors group-hover:bg-sand">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-taupe">
                      {contacts.linkedin.label}
                    </span>
                    <span className="block text-sm font-medium text-espresso">
                      {contacts.linkedin.display} · {profile.followersDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-taupe transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-marsala"
                  aria-hidden="true"
                />
              </a>

              {/* Instagram Card (rendered only when populated) */}
              {hasInstagram && contacts.instagram && (
                <a
                  href={contacts.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border-soft bg-surface p-4 transition-colors hover:border-gold/75"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-soft bg-ivory text-marsala transition-colors group-hover:bg-sand">
                      <InstagramIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-taupe">
                        {contacts.instagram.label}
                      </span>
                      <span className="block text-sm font-medium text-espresso">
                        {contacts.instagram.display}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-taupe transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-marsala"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Refined Quick-Contact Form */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-border-soft bg-surface p-6 shadow-[0_18px_48px_-32px_rgba(36,28,25,0.22)] sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-marsala via-gold to-marsala/40"
              />

              <h3 className="font-serif text-2xl font-semibold text-espresso sm:text-[1.7rem]">
                Envie uma mensagem rápida
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-taupe sm:text-sm">
                Escreva seu recado abaixo e escolha abrir diretamente no seu
                e-mail{hasWhatsApp ? ", enviar pelo WhatsApp" : ""} ou copiar o
                texto pronto.
              </p>

              {/* Subject Quick-Select Pills */}
              <div className="mt-5">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-taupe">
                  Sugestões de assunto
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {contactSection.subjectSuggestions.map((item) => {
                    const isActive = subject === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSubject(item)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                          isActive
                            ? "border-marsala bg-marsala text-white"
                            : "border-border-soft bg-ivory text-taupe hover:border-gold hover:text-espresso"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleEmailSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wide text-espresso"
                    >
                      Seu nome
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Como posso chamar você?"
                      className="mt-1.5 w-full rounded-xl border border-border-soft bg-ivory/70 px-4 py-3 text-sm text-espresso placeholder:text-taupe/60 transition-colors focus:border-marsala focus:bg-surface focus:outline-none focus:ring-2 focus:ring-marsala/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold tracking-wide text-espresso"
                    >
                      Assunto
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Ex.: Projeto de RH ou Networking"
                      className="mt-1.5 w-full rounded-xl border border-border-soft bg-ivory/70 px-4 py-3 text-sm text-espresso placeholder:text-taupe/60 transition-colors focus:border-marsala focus:bg-surface focus:outline-none focus:ring-2 focus:ring-marsala/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-wide text-espresso"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Compartilhe brevemente o contexto da sua mensagem ou proposta de conversa..."
                    className="mt-1.5 w-full resize-y rounded-xl border border-border-soft bg-ivory/70 px-4 py-3 text-sm leading-relaxed text-espresso placeholder:text-taupe/60 transition-colors focus:border-marsala focus:bg-surface focus:outline-none focus:ring-2 focus:ring-marsala/15"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-marsala px-6 py-3 text-sm font-medium text-white shadow-[0_8px_22px_-12px_rgba(158,71,71,0.7)] transition-colors hover:bg-marsala-hover"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Abrir no E-mail
                  </button>

                  {hasWhatsApp && (
                    <button
                      type="button"
                      onClick={handleWhatsAppSend}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-marsala/35 bg-ivory px-5 py-3 text-sm font-medium text-marsala transition-colors hover:border-marsala hover:bg-marsala/5"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Enviar via WhatsApp
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border-soft bg-surface px-4 py-3 text-xs font-medium text-taupe transition-colors hover:border-gold hover:text-espresso"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                        <span className="text-sage">Mensagem copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar rascunho</span>
                      </>
                    )}
                  </button>
                </div>

                {feedback && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="rounded-xl border border-gold/40 bg-ivory px-4 py-3 text-xs leading-relaxed text-espresso"
                  >
                    {feedback}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
