"use client";

import Link from "next/link";
import { Icon } from "./Icon";

const careLinks = ["Shipping & Returns", "Privacy Policy", "Sustainability", "Store Locator", "Contact Us"];

export function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/30 pt-xl pb-base">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-xl mb-xl">
          <div className="md:col-span-2">
            <h3 className="font-display text-headline-sm text-primary mb-md">LUME</h3>
            <p className="font-body text-body-md text-on-surface-variant mb-md max-w-[24rem]">
              Receba curadorias exclusivas e atualizações sobre nossas coleções em primeira mão.
            </p>
            <form className="flex gap-2 max-w-[28rem]" onSubmit={(e) => e.preventDefault()} suppressHydrationWarning>
              <input
                className="flex-grow bg-transparent border-b border-primary py-2 px-0 font-body text-body-md focus:border-secondary transition-colors outline-none"
                placeholder="E-mail"
                type="email"
              />
              <button className="font-body text-label-md font-semibold text-primary hover:text-secondary transition-colors uppercase tracking-widest">
                Enviar
              </button>
            </form>
          </div>
          <div>
            <h4 className="font-body text-label-md font-semibold text-primary mb-md tracking-widest uppercase">Atendimento</h4>
            <ul className="flex flex-col gap-base">
              {careLinks.map((label) => (
                <li key={label}>
                  <Link
                    className="font-body text-caption text-on-surface-variant hover:text-primary transition-colors uppercase tracking-widest"
                    href="/catalogo"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-body text-label-md font-semibold text-primary mb-md tracking-widest uppercase">Siga-nos</h4>
            <div className="flex gap-md">
              <a aria-label="Instagram" className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                <Icon name="camera" />
              </a>
              <a aria-label="Vídeos" className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                <Icon name="play_circle" />
              </a>
              <a aria-label="Chat" className="text-on-surface-variant hover:text-primary transition-colors" href="#">
                <Icon name="chat" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-outline-variant/20 pt-base flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-[10px] text-on-surface-variant tracking-widest uppercase">
            © 2024 LUME EXCLUSIVE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-md">
            <Icon name="credit_card" className="text-on-surface-variant/50 text-[20px]" />
            <Icon name="payments" className="text-on-surface-variant/50 text-[20px]" />
            <Icon name="account_balance" className="text-on-surface-variant/50 text-[20px]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
