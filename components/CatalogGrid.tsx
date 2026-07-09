"use client";

import { useState } from "react";
import { categories, products } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { Icon } from "./Icon";

export function CatalogGrid() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All Items");
  const filtered = filter === "All Items" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <header className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-base border-b border-outline-variant/30 pb-base">
          <h1 className="font-display text-headline-md text-primary">New Arrivals</h1>
          <p className="font-body text-label-md font-semibold text-on-surface-variant uppercase tracking-widest">
            {filtered.length} {filtered.length === 1 ? "Produto" : "Produtos"}
          </p>
        </div>
        <div className="mt-md flex items-center gap-base">
          <div className="flex-1 flex items-center gap-base overflow-x-auto hide-scrollbar py-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`whitespace-nowrap px-md py-sm rounded-full font-body text-label-md font-semibold transition-all ${
                  filter === cat
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <button className="hidden md:flex items-center gap-xs px-md py-sm border border-outline-variant rounded-lg font-body text-label-md font-semibold text-primary hover:bg-surface-container-low transition-all">
            <Icon name="tune" className="text-[18px]" />
            Filtros
          </button>
        </div>
      </header>

      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-x-gutter gap-y-xl">
        {filtered.map((product, i) => (
          <ProductCard key={product.slug} product={product} priority={i < 4} />
        ))}
      </section>
    </>
  );
}
