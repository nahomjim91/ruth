import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Page not found",
};

const ctaClass =
  "inline-block text-sm tracking-[0.25em] font-light uppercase text-lavender-deep hover:text-lavender-dark transition-colors duration-200";

export default function NotFound() {
  return (
    <div className="luxury-container py-16 lg:py-u-98">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center lg:max-w-u-860">
        <div className="w-32 py-6 px-8 flex justify-center items-center bg-card-bg lg:w-u-135">
          <div className="relative h-38 w-28 lg:h-u-152 lg:w-u-112">
            <Image
              fill
              sizes="112px"
              src="/images/products/deep-wave-raw-hair-bundle-product.jpg"
              alt="Three Ma Hair deep wave raw hair bundles"
              className="object-cover"
            />
          </div>
        </div>

        <p className="mt-10 font-sans text-sm tracking-widest uppercase font-medium text-stone lg:mt-u-48">
          Error 404
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight uppercase lg:text-u-93 lg:leading-none">
          Page not found
        </h1>
        <p className="mt-5 text-lg leading-relaxed lg:mt-u-24 lg:text-u-28 lg:leading-u-42">
          The page you&apos;re looking for has moved or doesn&apos;t exist.
        </p>

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:gap-10 lg:mt-u-48">
          <Link href="/" className={ctaClass}>
            ( Back to Home )
          </Link>
          <Link href="/products" className={ctaClass}>
            ( View the Collection )
          </Link>
        </div>
      </div>
    </div>
  );
}
