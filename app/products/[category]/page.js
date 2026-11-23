import { notFound } from "next/navigation";
import TileGrid from "@/components/products/TileGrid";
import SansDigits from "@/components/ui/SansDigits";
import {
  categories,
  getCategory,
  getProductsByCategory,
  isPriceOnRequest,
  productPath,
} from "@/lib/catalog";

// Only the catalogue's categories exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return { title: category.name, description: category.description };
}

export default async function CategoryPage({ params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const items = getProductsByCategory(slug).map((product) => ({
    key: product.slug,
    href: productPath(product),
    name: product.name,
    image: product.images[0],
    alt: `Model wearing the ${product.name}`,
    priceOnRequest: isPriceOnRequest(product),
  }));

  return (
    <div className="luxury-container pt-10 pb-20 lg:pt-u-55 lg:pb-0">
      {/* Mobile intro */}
      <header className="lg:hidden mx-auto max-w-xl text-center mb-12">
        <h1 className="font-serif text-5xl leading-tight">
          <SansDigits>{category.name}</SansDigits>
        </h1>
        <p className="mt-4 text-lg leading-relaxed">{category.description}</p>
      </header>

      {/* Desktop intro */}
      <header className="hidden lg:block text-center mb-u-126">
        <h1 className="font-serif text-u-93 leading-none">
          <SansDigits>{category.name}</SansDigits>
        </h1>
        <p className="mx-auto mt-u-11 max-w-u-860 text-u-36 leading-u-53">
          {category.description}
        </p>
      </header>

      <TileGrid items={items} linkLabel="Details" titleWrap="balance" desktopGridClass="gap-y-u-98" />
    </div>
  );
}
