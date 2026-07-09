"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice, Product } from "@/lib/products";
import { useCart } from "./CartContext";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addItem } = useCart();

  return (
    <div className="group">
      <div className="relative overflow-hidden mb-md aspect-[3/4] rounded-lg bg-surface-container">
        <Link href={`/produto/${product.slug}`} className="absolute inset-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        <button
          onClick={() => addItem(product.slug, product.sizes[0], product.colors[0].name)}
          className="absolute bottom-2 left-2 right-2 md:bottom-4 md:left-4 md:right-4 bg-white/90 backdrop-blur-sm text-primary py-2.5 md:py-3 px-1 font-body text-[10px] md:text-label-md font-semibold uppercase tracking-normal md:tracking-widest whitespace-nowrap overflow-hidden text-ellipsis md:opacity-0 md:group-hover:opacity-100 transition-all md:translate-y-4 md:group-hover:translate-y-0 duration-300 rounded"
        >
          Adicionar à Sacola
        </button>
      </div>
      <Link href={`/produto/${product.slug}`} className="block">
        <p className="font-body text-[10px] md:text-caption font-semibold text-on-surface-variant uppercase tracking-wide md:tracking-widest mb-1">
          {product.material}
        </p>
        <h4 className="font-body text-[14px] md:text-[16px] font-semibold tracking-wide text-primary mb-1 md:mb-base">
          {product.name}
        </h4>
        <p className="font-body text-body-md text-primary whitespace-nowrap">{formatPrice(product.price)}</p>
      </Link>
    </div>
  );
}
