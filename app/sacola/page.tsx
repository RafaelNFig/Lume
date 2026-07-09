"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import { Icon } from "@/components/Icon";
import { formatPrice } from "@/lib/products";

export default function SacolaPage() {
  const { items, subtotal, updateQty, removeItem, hydrated } = useCart();

  return (
    <main className="pt-[100px] pb-xl px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto min-h-screen">
      <div className="mb-lg">
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary mb-2">Sacola de Compras</h1>
        <p className="font-body text-body-md text-on-surface-variant max-w-[36rem]">
          Revise seus itens selecionados antes de finalizar a sua curadoria exclusiva.
        </p>
      </div>

      {hydrated && items.length === 0 ? (
        <div className="py-xl text-center flex flex-col items-center gap-md">
          <Icon name="shopping_bag" className="text-outline-variant text-[64px]" />
          <h2 className="font-display text-headline-sm text-primary">Sua sacola está vazia</h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Explore nossa curadoria e encontre peças que contam a sua história.
          </p>
          <Link
            href="/catalogo"
            className="mt-base px-lg py-4 bg-primary text-on-primary font-body text-label-md font-semibold uppercase tracking-widest rounded-lg hover:opacity-90 transition-all"
          >
            Explorar Coleção
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
          {/* Itens */}
          <div className="lg:col-span-8">
            <div className="space-y-base">
              {items.map((item) => (
                <div
                  key={`${item.slug}-${item.size}-${item.color}`}
                  className="flex flex-row gap-md py-md border-b border-outline-variant/30 group"
                >
                  <Link
                    href={`/produto/${item.slug}`}
                    className="relative w-24 md:w-32 shrink-0 aspect-[3/4] overflow-hidden rounded-lg bg-surface-container"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="128px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h3 className="font-body text-title-lg text-primary mb-1">{item.product.name}</h3>
                        <p className="font-body text-on-surface-variant uppercase tracking-widest text-[10px] font-semibold">
                          Tamanho: {item.size} | Cor: {item.color}
                        </p>
                      </div>
                      <span className="font-body text-title-lg text-primary whitespace-nowrap">
                        {formatPrice(item.product.price * item.qty)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center border border-outline-variant rounded-lg overflow-hidden">
                        <button
                          aria-label="Diminuir quantidade"
                          className="px-3 py-1 hover:bg-surface-container transition-colors text-primary"
                          onClick={() => updateQty(item.slug, item.size, item.color, item.qty - 1)}
                        >
                          <Icon name="remove" className="text-[18px]" />
                        </button>
                        <span className="px-4 font-body text-body-md font-semibold text-primary">{item.qty}</span>
                        <button
                          aria-label="Aumentar quantidade"
                          className="px-3 py-1 hover:bg-surface-container transition-colors text-primary"
                          onClick={() => updateQty(item.slug, item.size, item.color, item.qty + 1)}
                        >
                          <Icon name="add" className="text-[18px]" />
                        </button>
                      </div>
                      <button
                        className="flex items-center gap-2 font-body font-semibold text-on-surface-variant hover:text-error transition-colors uppercase text-[10px] tracking-widest"
                        onClick={() => removeItem(item.slug, item.size, item.color)}
                      >
                        <Icon name="delete" className="text-[16px]" />
                        Remover
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-lg p-lg bg-surface-container-low rounded-lg flex flex-col md:flex-row items-center justify-between gap-md border border-outline-variant/10">
              <div>
                <h4 className="font-display text-headline-sm text-primary mb-1">Deseja adicionar algo mais?</h4>
                <p className="font-body text-body-md text-on-surface-variant">
                  Confira nossa nova coleção &ldquo;Silent Luxury&rdquo;.
                </p>
              </div>
              <Link
                className="px-md py-sm border border-primary text-primary font-body text-label-md font-semibold uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300 rounded-lg"
                href="/catalogo"
              >
                Explorar Coleção
              </Link>
            </div>
          </div>

          {/* Resumo */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 bg-surface-container-lowest p-md md:p-lg rounded-xl shadow-sm border border-outline-variant/20">
              <h2 className="font-display text-headline-sm text-primary mb-lg">Resumo do Pedido</h2>
              <div className="space-y-4 mb-lg">
                <div className="flex justify-between">
                  <span className="font-body text-body-md text-on-surface-variant">Subtotal</span>
                  <span className="font-body text-body-md text-primary font-semibold">{formatPrice(subtotal)}</span>
                </div>
                <div className="pt-4 border-t border-outline-variant/30">
                  <label
                    className="block font-body text-on-surface-variant uppercase tracking-widest text-[10px] font-semibold mb-2"
                    htmlFor="shipping"
                  >
                    Cálculo de Frete
                  </label>
                  <div className="flex gap-2">
                    <input
                      className="flex-1 min-w-0 bg-surface border-0 border-b border-primary font-body text-body-md text-primary placeholder:text-outline-variant/50 outline-none py-2"
                      id="shipping"
                      placeholder="00000-000"
                      type="text"
                    />
                    <button className="px-4 py-2 bg-primary-container text-on-primary-container font-body uppercase tracking-widest text-[10px] font-semibold rounded-lg hover:opacity-90 transition-opacity">
                      Calcular
                    </button>
                  </div>
                  <p className="mt-2 text-[10px] font-body text-on-surface-variant flex items-center gap-1">
                    <Icon name="info" className="text-[14px]" />
                    Entrega estimada em 3-5 dias úteis.
                  </p>
                </div>
                <div className="pt-4">
                  <label
                    className="block font-body text-on-surface-variant uppercase tracking-widest text-[10px] font-semibold mb-2"
                    htmlFor="coupon"
                  >
                    Código Promocional
                  </label>
                  <input
                    className="w-full bg-surface border-0 border-b border-primary font-body text-body-md text-primary placeholder:text-outline-variant/50 outline-none py-2"
                    id="coupon"
                    placeholder="Inserir código"
                    type="text"
                  />
                </div>
              </div>
              <div className="pt-lg border-t border-outline-variant/30 mb-lg">
                <div className="flex justify-between items-baseline">
                  <span className="font-body text-title-lg text-primary">Total</span>
                  <div className="text-right">
                    <span className="font-display text-[28px] text-primary">{formatPrice(subtotal)}</span>
                    <p className="text-[10px] font-body text-on-surface-variant">
                      Ou 10x de {formatPrice(subtotal / 10)} sem juros
                    </p>
                  </div>
                </div>
              </div>
              <Link
                href="/checkout"
                className="block text-center w-full py-4 bg-primary text-on-primary font-body text-label-md font-semibold uppercase tracking-[0.2em] rounded-lg hover:bg-primary/90 transition-all shadow-lg active:scale-[0.98]"
              >
                Finalizar Pedido
              </Link>
              <div className="mt-md flex items-center justify-center gap-lg grayscale opacity-50">
                <Icon name="credit_card" className="text-[24px]" />
                <Icon name="barcode" className="text-[24px]" />
                <Icon name="contactless" className="text-[24px]" />
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
