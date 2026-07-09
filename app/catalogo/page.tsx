import type { Metadata } from "next";
import { CatalogGrid } from "@/components/CatalogGrid";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "Descubra as novidades da coleção LUME: linho, alfaiataria, seda e essenciais de algodão.",
};

export default function CatalogoPage() {
  return (
    <main className="pt-24 pb-xl min-h-screen">
      <CatalogGrid />
    </main>
  );
}
