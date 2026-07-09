import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import { ProductDetail } from "@/components/ProductDetail";
import { ProductCard } from "@/components/ProductCard";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.description };
}

export default async function ProdutoPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <main className="pt-24 pb-xl overflow-x-hidden">
      <nav className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-base">
        <ul className="flex flex-wrap gap-2 font-body text-[10px] md:text-label-md font-semibold text-on-surface-variant uppercase tracking-widest opacity-60">
          <li>
            <Link href="/catalogo">Shop</Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/catalogo">{product.category}</Link>
          </li>
          <li>/</li>
          <li className="text-primary font-bold">{product.name}</li>
        </ul>
      </nav>

      <ProductDetail product={product} />

      {/* Composição */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-xl">
        <div className="border-t border-outline-variant/30 pt-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-headline-sm text-primary">Composição &amp; Cuidados</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {product.material}. Produção consciente em pequenos lotes. Consulte a etiqueta para instruções de
                conservação e prefira lavagens delicadas para preservar a estrutura da peça.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              {["Detalhes da Modelagem", "Origem e Sustentabilidade"].map((label) => (
                <div
                  key={label}
                  className="flex justify-between items-center py-4 border-b border-outline-variant/20 group cursor-pointer"
                >
                  <span className="font-body text-label-md font-semibold uppercase tracking-widest">{label}</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">add</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Complete o Look */}
      <section className="mt-xl bg-surface-container-low py-xl">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex items-center justify-between mb-lg">
            <h2 className="font-display text-headline-md text-primary">Complete o Look</h2>
            <Link className="font-body text-label-md font-semibold text-primary underline underline-offset-8 uppercase tracking-widest" href="/catalogo">
              Ver toda coleção
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
