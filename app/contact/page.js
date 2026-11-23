import {
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  Phone,
  TelegramLogo,
  TiktokLogo,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { AccordionItem } from "@/components/ui/Accordion";
import VisitStore from "@/components/store/VisitStore";
import { business, contactLinks, faq, socialLinks } from "@/lib/business";

export const metadata = {
  title: "Contact",
  description:
    "Contact Ma Hair on Telegram or WhatsApp, or visit the store at South Gate Plaza, Bole, Addis Ababa.",
};

const FAQ = [
  { title: "Shipping", text: faq.shipping },
  { title: "Processing time", text: faq.processingTime },
  { title: "Returns & exchanges", text: faq.returns },
  { title: "Care", text: faq.care },
];

const SOCIAL_ICONS = { instagram: InstagramLogo, facebook: FacebookLogo, tiktok: TiktokLogo };
const SOCIAL_LABELS = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok" };

// Details still set to "TODO" in lib/business.js are hidden
const hasChat = Boolean(contactLinks.telegram || contactLinks.whatsapp);
const hasDirect = Boolean(contactLinks.phone || contactLinks.email);

const labelClass = "font-sans text-sm tracking-widest uppercase font-medium";

const ContactOptions = ({ desktop }) => {
  const button = `flex items-center justify-center gap-3 rounded-[3px] font-serif uppercase transition-colors duration-200 ${
    desktop ? "h-u-65 text-u-24" : "h-14 text-xl"
  }`;
  const row = `flex items-center gap-3 font-light hover:opacity-70 transition-opacity duration-200 ${
    desktop ? "text-u-22" : "text-lg"
  }`;
  return (
    <div className={desktop ? "space-y-u-48" : "space-y-10"}>
      {/* Telegram first (primary), WhatsApp second; each hidden until set */}
      {hasChat && (
        <div>
          <h2 className={labelClass}>Order & enquiries</h2>
          <div className={`mt-6 grid gap-3 ${contactLinks.telegram && contactLinks.whatsapp ? "sm:grid-cols-2" : ""}`}>
            {contactLinks.telegram && (
              <a href={contactLinks.telegram} target="_blank" rel="noopener noreferrer" className={`${button} border border-lavender-deep bg-lavender-deep text-page hover:border-lavender-dark hover:bg-lavender-dark`}>
                <TelegramLogo size={24} weight="light" aria-hidden="true" />
                Message on Telegram
              </a>
            )}
            {contactLinks.whatsapp && (
              <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className={`${button} border border-lavender-deep text-lavender-deep hover:bg-lavender-deep hover:text-page`}>
                <WhatsappLogo size={24} weight="light" aria-hidden="true" />
                Message on WhatsApp
              </a>
            )}
          </div>
        </div>
      )}

      {hasDirect && (
        <div>
          <h2 className={labelClass}>Direct</h2>
          <ul className="mt-6 space-y-4">
            {contactLinks.phone && (
              <li>
                <a href={contactLinks.phone} className={row}>
                  <Phone size={24} weight="light" aria-hidden="true" />
                  {business.phoneDisplay}
                </a>
              </li>
            )}
            {contactLinks.email && (
              <li>
                <a href={contactLinks.email} className={row}>
                  <EnvelopeSimple size={24} weight="light" aria-hidden="true" />
                  {business.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      )}

      {socialLinks.length > 0 && (
        <div>
          <h2 className={labelClass}>Follow us</h2>
          <div className="mt-6 flex gap-6">
            {socialLinks.map(({ platform, href }) => {
              const Icon = SOCIAL_ICONS[platform];
              return (
                <a
                  key={platform}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${business.name} on ${SOCIAL_LABELS[platform]}`}
                  className="hover:opacity-70 transition-opacity duration-200"
                >
                  {/* size 40 → 32px glyph, as in the footer */}
                  <Icon size={40} weight="light" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      )}

      <p className={`font-serif uppercase ${desktop ? "text-u-22" : "text-lg"}`}>
        In store — {business.locationShort}
      </p>
    </div>
  );
};

const Faq = ({ desktop }) => (
  <div>
    <h2 className={`font-serif ${desktop ? "text-u-41 leading-none" : "text-[28px] leading-none"}`}>
      Questions
    </h2>
    <div className={desktop ? "mt-u-30" : "mt-5"}>
      {FAQ.map((item) => (
        <AccordionItem key={item.title} title={item.title} items={item.items} text={item.text} variant={desktop ? "desktop" : "mobile"} />
      ))}
    </div>
  </div>
);

export default function ContactPage() {
  return (
    <>
    <div className="luxury-container pt-10 lg:pt-u-55">
      <PageHeader
        title="Contact"
        subline="Every order is placed personally. Message us or visit the store in Bole."
      />

      {/* Mobile Layout */}
      <div className="lg:hidden mx-auto mt-12 max-w-xl space-y-14">
        <Reveal>
          <ContactOptions />
        </Reveal>
        <Reveal>
          <Faq />
        </Reveal>
      </div>

      {/* Desktop Layout — 489-unit left column, as on the product page */}
      <div className="hidden lg:flex mt-u-98 items-start">
        <Reveal className="w-u-489 shrink-0">
          <ContactOptions desktop />
        </Reveal>
        <Reveal className="ml-u-100 min-w-0 flex-1">
          <Faq desktop />
        </Reveal>
      </div>
    </div>

    <VisitStore className="pt-20 pb-20 lg:pt-u-140 lg:pb-u-98" />
    </>
  );
}
