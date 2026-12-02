import { Suspense } from "react";
import type { Metadata } from "next";
import { Catalog } from "@/components/catalog";
export const metadata: Metadata = {
  title: "Catálogo",
  description: "Explora los 25 productos de demostración de Store Cabrera.",
};
export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <main id="main" className="wrap loading">
          Preparando tus descubrimientos…
        </main>
      }
    >
      <Catalog />
    </Suspense>
  );
}
