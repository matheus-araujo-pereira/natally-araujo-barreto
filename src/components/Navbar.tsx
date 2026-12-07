"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { natallyData } from "@/data/natally";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./Icons";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { profile, navigation, contacts } = natallyData;
  const hasWhatsApp = Boolean(contacts.whatsapp?.url);
  const hasInstagram = Boolean(contacts.instagram?.url);

  return (
    <header className="sticky top-0 z-50 border-b border-border-soft/80 bg-ivory/92 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand Monogram & Name */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`${profile.name} — voltar ao topo`}
        >
          <span className="flex h-9.5 w-9.5 items-center justify-center rounded-lg border border-gold/65 bg-surface font-display text-sm font-semibold tracking-tight text-espresso shadow-[0_1px_2px_rgba(36,28,25,0.04)] transition-colors group-hover:border-marsala">
            <span>N</span>
            <span className="text-marsala">B</span>
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-[17px] font-semibold tracking-[-0.015em] text-espresso">
              {profile.name}
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-taupe">
              {profile.currentRole}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[13px] font-medium tracking-wide text-taupe transition-colors hover:text-espresso after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-marsala after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={contacts.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Natally Barreto"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-soft bg-surface text-taupe transition-colors hover:border-marsala/50 hover:text-marsala"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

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

          <a
            href="#contato"
            className="inline-flex items-center gap-1.5 rounded-full bg-marsala px-5 py-2.5 text-[13px] font-medium tracking-wide text-white transition-colors hover:bg-marsala-hover"
          >
            Contato
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border-soft bg-surface text-espresso transition-colors hover:border-marsala/50 lg:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border-soft bg-ivory px-5 pb-6 pt-4 shadow-[0_18px_40px_-24px_rgba(36,28,25,0.22)] lg:hidden"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col space-y-1">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-[15px] font-medium text-espresso transition-colors hover:bg-sand hover:text-marsala"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="my-4 h-px bg-border-soft" />

          <div className="flex flex-col gap-3">
            <a
              href="#contato"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-marsala px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-marsala-hover"
            >
              Entrar em contato
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <a
                href={contacts.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-surface px-3.5 py-2 text-xs font-medium text-taupe transition-colors hover:border-marsala/50 hover:text-marsala"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>

              {hasWhatsApp && contacts.whatsapp && (
                <a
                  href={contacts.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-surface px-3.5 py-2 text-xs font-medium text-taupe transition-colors hover:border-marsala/50 hover:text-marsala"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              )}

              {hasInstagram && contacts.instagram && (
                <a
                  href={contacts.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-surface px-3.5 py-2 text-xs font-medium text-taupe transition-colors hover:border-marsala/50 hover:text-marsala"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
