import TileGrid from "@/components/products/TileGrid";
import { categories, categoryPath } from "@/lib/catalog";

export const metadata = {
  title: "Products",
  description:
    "Explore Ma Hair's range of premium, naturally luxurious human hair: wigs, raw bundles and extensions.",
};

const items = categories.map((category) => ({
  key: category.slug,
  href: categoryPath(category.slug),
  name: category.name,
  image: category.image,
  alt: `${category.name} by Ma Hair`,
}));

export default function ProductsPage() {
  return (
    <div className="luxury-container pt-10 pb-20 lg:pt-u-55 lg:pb-0">
      {/* Mobile intro */}
      <header className="lg:hidden mx-auto max-w-xl text-center mb-12">
        <h1 className="font-serif text-5xl leading-none uppercase">
          Products
        </h1>
        <p className="mt-5 text-lg leading-relaxed">
          Explore our range of premium, naturally luxurious human hair
        </p>
      </header>

      {/* Desktop intro */}
      <header className="hidden lg:block text-center mb-u-94">
        <h1 className="font-serif text-u-93 leading-none uppercase">
          Products
        </h1>
        <p className="mt-u-11 text-u-36 leading-u-53">
          Explore our range of premium, naturally luxurious human hair
        </p>
      </header>

      <TileGrid items={items} linkLabel="Explore" titleWrap="nowrap" desktopGridClass="gap-y-u-99" />
    </div>
  );
}
