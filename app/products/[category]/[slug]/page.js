import { notFound } from "next/navigation";
import ProductDetail from "@/components/products/ProductDetail";
import { getCategory, getProduct, products } from "@/lib/catalog";

// Only catalogue products exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ category: product.category, slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  if (!product) return {};
  return { title: product.name, description: product.description };
}

export default async function ProductPage({ params }) {
  const { category: categorySlug, slug } = await params;
  const product = getProduct(categorySlug, slug);
  const category = getCategory(categorySlug);
  if (!product || !category) notFound();

  return <ProductDetail product={product} category={category} />;
}
