import Reveal from "@/components/ui/Reveal";
import { business, hasHours, mapLinks } from "@/lib/business";

/**
 * Visit the Store: address, opening hours and an embedded Google Map.
 * Used on Home and Contact. Server component; motion via Reveal.
 * The map is softened (desaturated, slightly lighter) to sit in the
 * light ivory and lavender theme.
 */

const labelClass = "font-sans font-medium uppercase tracking-[0.3em] text-lavender-deep";
const ctaClass =
  "inline-block text-sm tracking-[0.25em] font-light uppercase text-lavender-deep hover:text-lavender-dark transition-colors duration-200";

// TODO: opening hours, pending the store's confirmation
const hoursText = hasHours ? business.hours : "To be confirmed";

const Map = ({ className = "" }) => (
  <Reveal variant="imageReveal" className={`relative overflow-hidden border border-line bg-card-bg ${className}`}>
    <iframe
      title={`Map: ${business.name}, ${business.location}`}
      src={mapLinks.embed}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className="absolute inset-0 h-full w-full grayscale-[0.7] brightness-[1.04] contrast-[0.92]"
    />
  </Reveal>
);

const directionsLink = (
  <a href={mapLinks.directions} target="_blank" rel="noopener noreferrer" className={ctaClass}>
    ( Get Directions )
  </a>
);

const VisitStore = ({ className = "" }) => (
  <section className={`bg-ivory ${className}`} aria-label="Visit the Store">
    <div className="luxury-container">
      {/* Mobile Layout */}
      <div className="lg:hidden mx-auto max-w-xl">
        <Reveal>
          <h2 className="font-serif text-5xl leading-tight">
            Visit the Store
          </h2>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className={`${labelClass} text-xs`}>
                Address
              </dt>
              <dd className="mt-2 text-lg font-light leading-relaxed">
                {business.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className={`${labelClass} text-xs`}>
                Opening Hours
              </dt>
              <dd className="mt-2 text-lg font-light text-stone">{hoursText}</dd>
            </div>
          </dl>
        </Reveal>
        <Map className="mt-10 aspect-[4/3]" />
        <div className="mt-8">{directionsLink}</div>
      </div>

      {/* Desktop Layout — info column, then the map filling the rest */}
      <div className="hidden lg:flex items-stretch">
        <Reveal className="flex w-u-420 shrink-0 flex-col justify-center pr-u-60">
          <h2 className="font-serif text-u-80 leading-none">
            Visit the Store
          </h2>
          <dl className="mt-u-48 space-y-u-30">
            <div>
              <dt className={`${labelClass} text-u-14`}>
                Address
              </dt>
              <dd className="mt-u-12 text-u-24 leading-u-35 font-light">
                {business.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className={`${labelClass} text-u-14`}>
                Opening Hours
              </dt>
              <dd className="mt-u-12 text-u-24 font-light text-stone">{hoursText}</dd>
            </div>
          </dl>
          <div className="mt-u-48">{directionsLink}</div>
        </Reveal>
        <Map className="h-u-480 min-w-0 flex-1" />
      </div>
    </div>
  </section>
);

export default VisitStore;
