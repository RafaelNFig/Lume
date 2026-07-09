"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatPrice, Product } from "@/lib/products";
import { useCart } from "./CartContext";
import { Icon } from "./Icon";

export function ProductDetail({ product }: { product: Product }) {
  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState(product.sizes[0]);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const router = useRouter();

  const handleAdd = () => {
    addItem(product.slug, size, color);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product.slug, size, color);
    router.push("/sacola");
  };

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-gutter lg:gap-xl">
      {/* Galeria */}
      <div className="md:col-span-7 flex flex-col gap-base">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg group bg-surface-container">
          <Image
            src={gallery[activeImage]}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 58vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {gallery.length > 1 && (
            <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                aria-label="Imagem anterior"
                className="bg-white/80 p-2 rounded-full shadow-lg"
                onClick={() => setActiveImage((activeImage - 1 + gallery.length) % gallery.length)}
              >
                <Icon name="chevron_left" />
              </button>
              <button
                aria-label="Próxima imagem"
                className="bg-white/80 p-2 rounded-full shadow-lg"
                onClick={() => setActiveImage((activeImage + 1) % gallery.length)}
              >
                <Icon name="chevron_right" />
              </button>
            </div>
          )}
        </div>
        {gallery.length > 1 && (
          <div className="grid grid-cols-4 gap-base">
            {gallery.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={`relative aspect-square bg-surface-container-high rounded cursor-pointer overflow-hidden transition-opacity ${
                  i === activeImage ? "ring-1 ring-primary" : "hover:opacity-80"
                }`}
              >
                <Image src={img} alt={`${product.name} — foto ${i + 1}`} fill sizes="15vw" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Detalhes */}
      <div className="md:col-span-5 flex flex-col gap-md py-4 md:sticky md:top-28 h-fit">
        <header className="flex flex-col gap-2">
          <span className="font-body text-label-md font-semibold text-secondary tracking-[0.2em] uppercase">
            {product.newArrival ? "Edição Limitada" : product.material}
          </span>
          <h1 className="font-display text-headline-md text-primary">{product.name}</h1>
          <p className="font-body text-title-lg text-on-surface-variant">{formatPrice(product.price)}</p>
          <p className="font-body text-caption text-on-surface-variant/70">
            ou 10x de {formatPrice(product.price / 10)}
          </p>
        </header>
        <div className="h-px bg-outline-variant/30 w-full" />
        <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">{product.description}</p>

        {/* Cor */}
        <div className="flex flex-col gap-sm">
          <span className="font-body text-label-md font-semibold uppercase tracking-widest text-primary">
            Cor: {color}
          </span>
          <div className="flex gap-4">
            {product.colors.map((c) => (
              <button
                key={c.name}
                title={c.name}
                aria-label={`Cor ${c.name}`}
                onClick={() => setColor(c.name)}
                className={`w-8 h-8 rounded-full ring-offset-2 transition-all active:scale-95 ${
                  color === c.name ? "ring-2 ring-primary" : "ring-1 ring-outline-variant hover:ring-primary"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        {/* Tamanho */}
        <div className="flex flex-col gap-sm">
          <div className="flex justify-between items-center">
            <span className="font-body text-label-md font-semibold uppercase tracking-widest text-primary">Tamanho</span>
            <button className="font-body text-label-md font-semibold text-on-surface-variant underline underline-offset-4 hover:text-primary transition-colors">
              Guia de Medidas
            </button>
          </div>
          <div className="grid grid-cols-4 gap-base">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`py-3 px-4 rounded-lg font-body text-label-md font-semibold transition-all ${
                  size === s
                    ? "border-2 border-primary bg-primary text-on-primary"
                    : "border border-outline-variant hover:border-primary"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col gap-base mt-4">
          <button
            onClick={handleAdd}
            className="w-full py-4 md:py-5 bg-primary-container text-on-primary font-body text-[11px] md:text-label-md font-semibold uppercase tracking-wide md:tracking-widest rounded-lg shadow-xl shadow-primary/10 hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300"
          >
            {added ? "Adicionado à Sacola ✓" : "Adicionar à minha Curadoria"}
          </button>
          <button
            onClick={handleBuyNow}
            className="w-full py-3.5 md:py-4 border border-primary text-primary font-body text-[11px] md:text-label-md font-semibold uppercase tracking-wide md:tracking-widest rounded-lg hover:bg-surface-container-low transition-colors"
          >
            Comprar com 1-Clique
          </button>
        </div>

        {/* Selos */}
        <div className="grid grid-cols-3 gap-base mt-lg">
          {[
            { icon: "eco", label: "Tecido Sustentável" },
            { icon: "autorenew", label: "Troca Grátis" },
            { icon: "payments", label: "Parcelamento 10x" },
          ].map((badge) => (
            <div key={badge.label} className="flex flex-col items-center text-center gap-2">
              <Icon name={badge.icon} className="text-secondary scale-110" />
              <span className="font-body text-[10px] uppercase tracking-tight text-on-surface-variant font-semibold">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
