import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Icon } from "@/components/Icon";

const featuredCategories = [
  { name: "Alfaiataria", image: "/images/cat-alfaiataria.jpg" },
  { name: "Linho", image: "/images/cat-linho.jpg" },
  { name: "Essenciais", image: "/images/cat-essenciais.jpg" },
];

export default function HomePage() {
  const bestSellers = products.filter((p) => p.featured).slice(0, 4);

  return (
    <main>
      {/* Hero */}
      <section className="relative mt-16 md:mt-[72px] h-[60vh] md:h-[80vh] w-full overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt="Mulher vestindo look minimalista de linho em tons quentes"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-surface/90 via-surface/40 to-transparent" />
        <div className="relative h-full flex flex-col justify-end items-center pb-lg md:pb-xl px-margin-mobile text-center">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary max-w-3xl mb-base text-balance">
            Sua essência em cada costura
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-primary/80 mb-md max-w-[36rem] text-balance">
            Descubra a elegância atemporal desenhada para a mulher contemporânea.
          </p>
          <Link
            className="bg-primary text-on-primary px-md md:px-lg py-4 rounded-lg font-body text-[11px] md:text-label-md font-semibold tracking-wide md:tracking-widest uppercase whitespace-nowrap hover:opacity-90 transition-all shadow-lg hover:shadow-xl"
            href="/catalogo"
          >
            Descubra a Nova Coleção
          </Link>
        </div>
      </section>

      {/* Curadoria */}
      <section className="py-xl px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="collection">
        <div className="flex flex-col md:flex-row justify-between items-end mb-lg gap-4">
          <div className="max-w-[28rem]">
            <h2 className="font-display text-headline-md text-primary mb-2">Curadoria Lume</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Peças pensadas para transitar entre o casual e o sofisticado com naturalidade.
            </p>
          </div>
          <Link
            className="font-body text-label-md font-semibold text-primary border-b border-primary pb-1 hover:text-secondary hover:border-secondary transition-colors uppercase tracking-widest"
            href="/catalogo"
          >
            Ver Tudo
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {featuredCategories.map((cat) => (
            <Link key={cat.name} href="/catalogo" className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden mb-md">
                <Image
                  src={cat.image}
                  alt={`Categoria ${cat.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="font-body text-title-lg text-primary text-center">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Filosofia */}
      <section className="bg-[#F2F2F2] py-xl">
        <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-xl items-center">
          <RevealOnScroll>
            <span className="font-body text-label-md font-semibold text-secondary tracking-widest block mb-4 uppercase">
              Filosofia
            </span>
            <h2 className="font-display text-headline-md md:text-display-lg text-primary mb-md">Cápsula Inteligente</h2>
            <p className="font-body text-body-lg text-on-surface-variant mb-base leading-relaxed">
              Acreditamos que o luxo reside na simplicidade e na consciência. Nossa proposta de Cápsula Inteligente foca
              em peças versáteis que se multiplicam no seu guarda-roupa.
            </p>
            <p className="font-body text-body-lg text-on-surface-variant mb-lg leading-relaxed">
              Menos, porém melhor. Design que ignora tendências passageiras para abraçar a eternidade do estilo pessoal.
            </p>
            <Link href="/catalogo" className="flex items-center gap-base font-body text-label-md font-semibold text-primary group uppercase tracking-widest">
              Conheça o Conceito
              <Icon name="arrow_right_alt" className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </RevealOnScroll>
          <RevealOnScroll className="relative aspect-video md:aspect-square">
            <div className="relative w-full h-full shadow-2xl">
              <Image
                src="/images/mission.jpg"
                alt="Estúdio minimalista com arara de peças em tons neutros"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Os Favoritos */}
      <section className="py-xl px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="text-center mb-xl">
          <h2 className="font-display text-headline-md text-primary mb-2">Os Favoritos</h2>
          <div className="w-12 h-[1px] bg-secondary mx-auto" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter">
          {bestSellers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
