import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import TileGrid from "@/components/products/TileGrid";
import { getFeaturedProducts, isPriceOnRequest, productPath } from "@/lib/catalog";

/**
 * Home: the catalogue's featured products, in the same tile style as the
 * category grids, with a link through to every category.
 */

const items = getFeaturedProducts().map((product) => ({
  key: product.slug,
  href: productPath(product),
  name: product.name,
  image: product.images[0],
  alt: `Model wearing the ${product.name}`,
  priceOnRequest: isPriceOnRequest(product),
}));

const ctaClass =
  "inline-block text-sm tracking-[0.25em] font-light uppercase text-lavender-deep hover:text-lavender-dark transition-colors duration-200";

const viewAll = (
  <Link href="/products" className={ctaClass}>
    ( View All )
  </Link>
);

const FeaturedPieces = () => {
  if (items.length === 0) return null;

  return (
    <section className="py-16 md:py-20 lg:py-24">
      <div className="luxury-container">
        {/* Mobile heading */}
        <Reveal className="lg:hidden mx-auto max-w-xl text-center mb-12">
          <h2 className="font-serif text-5xl leading-tight tracking-wide uppercase">
            Featured Pieces
          </h2>
        </Reveal>

        {/* Desktop heading */}
        <Reveal className="hidden lg:block text-center mb-u-94">
          <h2 className="font-serif text-u-93 leading-none uppercase">
            Featured Pieces
          </h2>
        </Reveal>

        {/* TileGrid has its own mobile and desktop blocks; on desktop it ends
            with the 98-unit row gap, so the link needs no extra margin there */}
        <TileGrid
          items={items}
          linkLabel="Details"
          titleWrap="balance"
          desktopGridClass="gap-y-u-98"
          mobileColumns={2}
        />

        <Reveal variant="fadeOnly" className="mt-12 lg:mt-0 text-center">
          {viewAll}
        </Reveal>
      </div>
    </section>
  );
};

export default FeaturedPieces;
