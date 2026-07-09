export type Product = {
  slug: string;
  name: string;
  price: number;
  category: "Alfaiataria" | "Linho" | "Seda" | "Algodão" | "Acessórios";
  material: string;
  description: string;
  image: string;
  gallery?: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  featured?: boolean;
  newArrival?: boolean;
};

export const products: Product[] = [
  {
    slug: "blazer-linho-areia",
    name: "Blazer de Linho Areia",
    price: 890,
    category: "Linho",
    material: "Linho Premium",
    description:
      "Alfaiataria consciente com toque de linho natural. Perfeito para transitar entre o trabalho e o jantar, trazendo a leveza das fibras naturais para o guarda-roupa contemporâneo.",
    image: "/images/blazer-linho-areia.jpg",
    gallery: [
      "/images/blazer-main.jpg",
      "/images/blazer-thumb-2.jpg",
      "/images/blazer-thumb-3.jpg",
      "/images/blazer-thumb-4.jpg",
    ],
    colors: [
      { name: "Areia", hex: "#E5DACE" },
      { name: "Verde Floresta", hex: "#2D4031" },
      { name: "Off-White", hex: "#F5F5F5" },
    ],
    sizes: ["P", "M", "G", "GG"],
    featured: true,
    newArrival: true,
  },
  {
    slug: "calca-pantalona-off-white",
    name: "Calça Pantalona Off-White",
    price: 640,
    category: "Alfaiataria",
    material: "Alfaiataria Clássica",
    description:
      "Cintura alta e caimento amplo que flui com elegância. O off-white impecável eleva qualquer composição, do escritório ao fim de semana.",
    image: "/images/calca-pantalona-off-white.jpg",
    colors: [
      { name: "Off-White", hex: "#F5F5F5" },
      { name: "Areia", hex: "#E5DACE" },
    ],
    sizes: ["36", "38", "40", "42"],
    featured: true,
  },
  {
    slug: "regata-seda-charcoal",
    name: "Regata em Seda Charcoal",
    price: 420,
    category: "Seda",
    material: "Seda Pura",
    description:
      "Seda pura com brilho sutil e alças delicadas. Uma peça essencial que transita entre camadas de inverno e noites de verão.",
    image: "/images/regata-seda-charcoal.jpg",
    colors: [
      { name: "Charcoal", hex: "#3A3E40" },
      { name: "Off-White", hex: "#F5F5F5" },
    ],
    sizes: ["P", "M", "G"],
    featured: true,
  },
  {
    slug: "camisa-oversized-stone",
    name: "Camisa Oversized Stone",
    price: 510,
    category: "Algodão",
    material: "Algodão Orgânico",
    description:
      "Algodão orgânico de toque macio em modelagem oversized. Conforto e sofisticação em uma única peça atemporal.",
    image: "/images/camisa-oversized-stone.jpg",
    colors: [
      { name: "Stone", hex: "#C9C2B8" },
      { name: "Branco", hex: "#FFFFFF" },
    ],
    sizes: ["P", "M", "G", "GG"],
    featured: true,
  },
  {
    slug: "vestido-midi-fluido",
    name: "Vestido Midi Fluido",
    price: 489,
    category: "Linho",
    material: "Linho Natural",
    description:
      "Linho leve com caimento fluido que acompanha o movimento. O vestido essencial para dias de sol com elegância sem esforço.",
    image: "/images/vestido-midi-fluido.jpg",
    colors: [
      { name: "Branco", hex: "#FFFFFF" },
      { name: "Areia", hex: "#E5DACE" },
    ],
    sizes: ["P", "M", "G"],
    newArrival: true,
  },
  {
    slug: "calca-alfaiataria-areia",
    name: "Calça Alfaiataria Areia",
    price: 620,
    category: "Alfaiataria",
    material: "Alfaiataria Clássica",
    description:
      "Cintura alta e linhas precisas de alfaiataria em tom areia. Refinamento e versatilidade para o dia a dia contemporâneo.",
    image: "/images/calca-alfaiataria-areia.jpg",
    colors: [{ name: "Areia", hex: "#E5DACE" }],
    sizes: ["36", "38", "40", "42"],
    newArrival: true,
  },
  {
    slug: "regata-seda-pura",
    name: "Regata em Seda Pura",
    price: 395,
    category: "Seda",
    material: "Seda Pura",
    description:
      "Brilho acetinado e leveza absoluta. A regata em seda pura é a base perfeita para composições em camadas.",
    image: "/images/regata-seda-pura.jpg",
    colors: [{ name: "Charcoal", hex: "#3A3E40" }],
    sizes: ["P", "M", "G"],
    newArrival: true,
  },
  {
    slug: "blazer-linho-estruturado",
    name: "Blazer Linho Estruturado",
    price: 890,
    category: "Linho",
    material: "Linho Premium",
    description:
      "Estrutura impecável em linho bege. Ombros definidos e caimento arquitetônico para looks de presença.",
    image: "/images/blazer-linho-estruturado.jpg",
    colors: [{ name: "Bege", hex: "#D9CBB8" }],
    sizes: ["P", "M", "G", "GG"],
    newArrival: true,
  },
  {
    slug: "conjunto-knit-comfort",
    name: "Conjunto Knit Comfort",
    price: 540,
    category: "Algodão",
    material: "Tricô de Algodão",
    description:
      "Tricô de algodão macio em off-white. O conjunto que redefine o conforto com sofisticação.",
    image: "/images/conjunto-knit-comfort.jpg",
    colors: [{ name: "Off-White", hex: "#F5F5F5" }],
    sizes: ["P", "M", "G"],
    newArrival: true,
  },
  {
    slug: "saia-plissada-noite",
    name: "Saia Plissada Noite",
    price: 410,
    category: "Alfaiataria",
    material: "Crepe Premium",
    description:
      "Plissado em movimento no tom preto profundo. Elegância fluida para noites memoráveis.",
    image: "/images/saia-plissada-noite.jpg",
    colors: [{ name: "Preto", hex: "#1A1C1C" }],
    sizes: ["36", "38", "40", "42"],
    newArrival: true,
  },
  {
    slug: "camisa-algodao-premium",
    name: "Camisa Algodão Premium",
    price: 380,
    category: "Algodão",
    material: "Algodão Premium",
    description:
      "Listras clássicas em algodão de alta qualidade. A camisa impecável que atravessa estações.",
    image: "/images/camisa-algodao-premium.jpg",
    colors: [{ name: "Azul Claro", hex: "#B9CDE0" }],
    sizes: ["P", "M", "G", "GG"],
    newArrival: true,
  },
  {
    slug: "trench-coat-minimal",
    name: "Trench Coat Minimal",
    price: 1250,
    category: "Alfaiataria",
    material: "Gabardine Premium",
    description:
      "Silhueta oversized em tons neutros. O trench coat que corona qualquer produção com presença arquitetônica.",
    image: "/images/trench-coat-minimal.jpg",
    colors: [{ name: "Neutro", hex: "#CFC8BD" }],
    sizes: ["P", "M", "G"],
    newArrival: true,
  },
  {
    slug: "calca-pantalona-linho",
    name: "Calça Pantalona Linho",
    price: 429,
    category: "Linho",
    material: "Linho Natural",
    description:
      "Pantalona em linho areia com movimento fluido. Combina perfeitamente com o Blazer de Linho Areia.",
    image: "/images/calca-pantalona-linho.jpg",
    colors: [{ name: "Areia", hex: "#E5DACE" }],
    sizes: ["36", "38", "40", "42"],
  },
  {
    slug: "sandalia-couro-artisan",
    name: "Sandália Couro Artisan",
    price: 347,
    category: "Acessórios",
    material: "Couro Natural",
    description:
      "Couro natural trabalhado artesanalmente. Design atemporal com produção consciente.",
    image: "/images/sandalia-couro-artisan.jpg",
    colors: [{ name: "Caramelo", hex: "#B5824E" }],
    sizes: ["35", "36", "37", "38", "39"],
  },
  {
    slug: "colar-organico-gold",
    name: "Colar Orgânico Gold",
    price: 215,
    category: "Acessórios",
    material: "Banho de Ouro",
    description:
      "Pingente de formas orgânicas com banho de ouro. O detalhe delicado que ilumina o essencial.",
    image: "/images/colar-organico-gold.jpg",
    colors: [{ name: "Dourado", hex: "#D4AF37" }],
    sizes: ["Único"],
  },
  {
    slug: "bolsa-totem-couro",
    name: "Bolsa Totem Couro",
    price: 890,
    category: "Acessórios",
    material: "Couro Premium",
    description:
      "Estrutura precisa em couro verde floresta. A bolsa que equilibra funcionalidade e design de autor.",
    image: "/images/bolsa-totem-couro.jpg",
    colors: [{ name: "Verde Floresta", hex: "#2D4031" }],
    sizes: ["Único"],
  },
  {
    slug: "tshirt-algodao-egipcio",
    name: "T-shirt Algodão Egípcio",
    price: 240,
    category: "Algodão",
    material: "Algodão Egípcio",
    description:
      "Gola canelada premium e toque encorpado. A t-shirt branca definitiva do guarda-roupa cápsula.",
    image: "/images/tshirt-algodao-egipcio.jpg",
    colors: [{ name: "Branco", hex: "#FFFFFF" }],
    sizes: ["P", "M", "G", "GG"],
  },
];

export const categories = ["All Items", "Linho", "Algodão", "Alfaiataria", "Seda", "Acessórios"] as const;

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
