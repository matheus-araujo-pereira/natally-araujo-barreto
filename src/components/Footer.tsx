import { Mail } from "lucide-react";
import { natallyData } from "@/data/natally";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./Icons";

export function Footer() {
  const { profile, navigation, contacts } = natallyData;
  const hasWhatsApp = Boolean(contacts.whatsapp?.url);
  const hasInstagram = Boolean(contacts.instagram?.url);

  return (
    <footer className="border-t border-border-soft bg-ivory py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Signature */}
          <div className="flex items-center gap-3.5">
            <a
              href="#inicio"
              className="flex h-9.5 w-9.5 items-center justify-center rounded-lg border border-gold/65 bg-surface font-display text-sm font-semibold text-espresso transition-colors hover:border-marsala"
              aria-label="Voltar ao início"
            >
              <span>N</span>
              <span className="text-marsala">B</span>
            </a>
            <div>
              <p className="font-display text-base font-semibold text-espresso">
                {profile.name}
              </p>
              <p className="text-xs text-taupe">
                {profile.currentRole} · {profile.location}
              </p>
            </div>
          </div>

          {/* Anchor Links */}
          <nav
            aria-label="Navegação do rodapé"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-taupe"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-marsala"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              className="transition-colors hover:text-marsala"
            >
              Contato
            </a>
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${contacts.email}`}
              aria-label={`Enviar e-mail para ${contacts.email}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border-soft bg-surface text-taupe transition-colors hover:border-marsala/50 hover:text-marsala"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={contacts.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Natally Barreto"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border-soft bg-surface text-taupe transition-colors hover:border-marsala/50 hover:text-marsala"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>

            {hasWhatsApp && contacts.whatsapp && (
              <a
                href={contacts.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Natally Barreto"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-soft bg-surface text-taupe transition-colors hover:border-marsala/50 hover:text-marsala"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            )}

            {hasInstagram && contacts.instagram && (
              <a
                href={contacts.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Natally Barreto"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-soft bg-surface text-taupe transition-colors hover:border-marsala/50 hover:text-marsala"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-border-soft/80 pt-6 text-[11px] text-taupe sm:flex-row sm:items-center">
          <p>
            © 2026 {profile.name}. Apresentação profissional &amp; trajetória em
            Gestão de Pessoas.
          </p>
          <p className="text-xs font-medium text-taupe">
            Pessoas, cultura e resultados sustentáveis.
          </p>
        </div>
      </div>
    </footer>
  );
}
