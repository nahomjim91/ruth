/**
 * Page title + subline, styled like the /products header
 * (design/products-categories.png): 93-unit serif title, 36-unit subline.
 * Separate mobile and desktop blocks, per the layout rules.
 */
const PageHeader = ({ title, subline, uppercase = true }) => {
  const caps = uppercase ? "uppercase" : "";
  return (
    <>
      <header className="lg:hidden mx-auto max-w-xl text-center">
        <h1 className={`font-serif text-5xl leading-tight ${caps}`}>{title}</h1>
        {subline && <p className="mt-4 text-lg leading-relaxed">{subline}</p>}
      </header>

      <header className="hidden lg:block text-center">
        <h1 className={`font-serif text-u-93 leading-none ${caps}`}>{title}</h1>
        {subline && (
          <p className="mx-auto mt-u-11 max-w-u-860 text-u-36 leading-u-53">{subline}</p>
        )}
      </header>
    </>
  );
};

export default PageHeader;
