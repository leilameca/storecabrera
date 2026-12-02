import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { ProductDetail } from "@/components/product-detail";
import { ProductCard } from "@/components/product-card";
export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  return {
    title: p?.name || "Producto no encontrado",
    description: p?.description,
  };
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  if (!p) notFound();
  const related = products
    .filter((other) => other.id !== p.id && other.category === p.category)
    .slice(0, 5);
  return (
    <main id="main" className="wrap product-page">
      <ProductDetail product={p} />
      <section className="home-section">
        <div className="section-heading">
          <h2>También va contigo</h2>
          <Link
            className="section-link"
            href={`/catalogo?categoria=${encodeURIComponent(p.category)}`}
          >
            Ver categoría
          </Link>
        </div>
        <div className="product-grid">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
