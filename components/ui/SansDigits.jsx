/**
 * The serif display font's numerals render poorly (e.g. "360"), so digit
 * runs inside serif titles are set in the sans font at a light weight.
 * They follow the title's size: 0.9em brings Helvetica Now's digit height
 * (0.73em) down to the serif's cap height (0.66em).
 *
 * Works in server and client components:
 *   <h2 className="font-serif ..."><SansDigits>{product.name}</SansDigits></h2>
 */
const SansDigits = ({ children }) => {
  if (typeof children !== "string") return children;
  return children
    .split(/(\d+)/)
    .map((part, i) =>
      i % 2 === 1 ? (
        <span key={i} className="font-sans font-light text-[0.9em]">
          {part}
        </span>
      ) : (
        part
      )
    );
};

export default SansDigits;
