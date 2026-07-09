"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { formatPrice } from "@/lib/products";

type Order = {
  number: string;
  total: number;
  payment: "pix" | "card";
  itemCount: number;
  date: string;
};

const socialImages = ["/images/social-1.jpg", "/images/social-2.jpg", "/images/social-3.jpg", "/images/social-4.jpg"];

export default function PedidoConfirmadoPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem("lume-last-order");
      if (stored) setOrder(JSON.parse(stored));
    } catch {
      /* sem pedido registrado */
    }
  }, []);

  return (
    <main className="pt-32 pb-xl px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto overflow-hidden">
      {/* Celebração */}
      <section className="flex flex-col items-center text-center mb-xl fade-in">
        <div className="mb-md">
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mb-base mx-auto">
            <Icon name="check" className="text-surface text-4xl" />
          </div>
          <p className="font-body text-label-md font-semibold text-secondary uppercase tracking-[0.2em] mb-sm">
            Pedido Realizado
          </p>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary mb-md">
            Seu pedido foi recebido com sucesso
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Obrigado por escolher a LUME. Estamos preparando suas peças com o cuidado e a exclusividade que você
            merece. Em breve, sua curadoria chegará até você.
          </p>
        </div>
      </section>

      {/* Resumo bento */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-xl fade-in" style={{ animationDelay: "0.2s" }}>
        <div className="md:col-span-8 bg-surface-container-lowest p-md md:p-lg rounded-xl shadow-[0_20px_40px_-15px_rgba(23,40,42,0.05)] border border-outline-variant/20 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-lg">
              <div>
                <h2 className="font-body text-title-lg text-primary mb-xs">Resumo da Entrega</h2>
                <p className="font-body text-caption text-on-surface-variant">
                  Pedido #{order?.number ?? "LME-0000000"}
                  {order && (
                    <>
                      {" "}
                      · {order.itemCount} {order.itemCount === 1 ? "item" : "itens"} ·{" "}
                      <span className="font-semibold text-primary">{formatPrice(order.total)}</span> via{" "}
                      {order.payment === "pix" ? "Pix" : "Cartão de Crédito"}
                    </>
                  )}
                </p>
              </div>
              <div className="px-4 py-1 bg-primary-fixed text-on-primary-fixed-variant font-body text-label-md font-semibold rounded-full">
                EM PROCESSAMENTO
              </div>
            </div>
            <div className="flex flex-col gap-lg">
              <div className="flex items-start gap-md">
                <Icon name="location_on" className="text-primary mt-1" />
                <div>
                  <p className="font-body text-label-md font-semibold text-primary uppercase mb-1">Endereço de Entrega</p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Endereço informado no checkout.
                    <br />
                    Você receberá o código de rastreio por e-mail.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-md">
                <Icon name="local_shipping" className="text-primary mt-1" />
                <div>
                  <p className="font-body text-label-md font-semibold text-primary uppercase mb-1">Método de Envio</p>
                  <p className="font-body text-body-md text-on-surface-variant">Frete Expresso (3-5 dias úteis)</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-lg pt-lg border-t border-outline-variant/30">
            <Link
              href="/catalogo"
              className="w-full md:w-auto bg-primary text-on-primary px-lg py-4 rounded-lg font-body text-label-md font-semibold hover:opacity-90 transition-all flex md:inline-flex items-center justify-center gap-base uppercase tracking-widest"
            >
              Continuar Comprando
              <Icon name="arrow_forward" className="text-sm" />
            </Link>
          </div>
        </div>
        <div className="md:col-span-4 flex flex-col gap-gutter">
          <div className="relative h-64 md:h-full min-h-[300px] overflow-hidden rounded-xl">
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-primary/60 to-transparent" />
            <Image
              src="/images/celebration.jpg"
              alt="Mulher com vestido de seda em estúdio iluminado"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
            <div className="absolute bottom-md left-md right-md z-20">
              <h3 className="font-display text-headline-sm text-surface mb-xs">Aguarde o Inesperado</h3>
              <p className="font-body text-body-md text-surface/80">Sua experiência LUME está apenas começando.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Social */}
      <section className="bg-surface-container-low rounded-xl p-md md:p-xl text-center fade-in" style={{ animationDelay: "0.4s" }}>
        <Icon name="auto_awesome" className="text-primary text-4xl mb-md" />
        <h3 className="font-display text-headline-md text-primary mb-md">Junte-se ao nosso Journal</h3>
        <p className="font-body text-body-lg text-on-surface-variant max-w-[36rem] mx-auto mb-lg">
          Siga-nos no Instagram para inspirações diárias, bastidores de nossas coleções e acesso antecipado a novos
          lançamentos.
        </p>
        <div className="flex flex-wrap justify-center gap-md">
          <a
            className="flex items-center gap-base px-lg py-4 bg-surface-container-lowest text-primary border border-outline-variant/30 rounded-full font-body text-label-md font-semibold hover:bg-primary hover:text-on-primary transition-all duration-300"
            href="#"
          >
            <Icon name="photo_camera" className="text-lg" />
            @LUME_OFFICIAL
          </a>
          <a
            className="flex items-center gap-base px-lg py-4 bg-surface-container-lowest text-primary border border-outline-variant/30 rounded-full font-body text-label-md font-semibold hover:bg-primary hover:text-on-primary transition-all duration-300"
            href="#"
          >
            <Icon name="play_circle" className="text-lg" />
            VEJA O REELS
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-base mt-xl">
          {socialImages.map((img) => (
            <div key={img} className="relative aspect-square overflow-hidden rounded-lg group">
              <Image
                src={img}
                alt="Inspiração LUME no Instagram"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover grayscale hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
