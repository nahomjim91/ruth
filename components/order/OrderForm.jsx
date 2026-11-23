import { TelegramLogo, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { business } from "@/lib/business";

/* ---------------------------------------------------------
   ORDER FORM — layout only (Phase 3B)
   Phase 4 wires submit: POST /api/order, then WhatsApp / Telegram.
   Rendered once with responsive classes (not separate mobile and
   desktop blocks) so each input keeps a unique id for its label.
   --------------------------------------------------------- */

const labelClass = "block font-sans text-sm tracking-widest uppercase font-medium";
const fieldClass =
  "mt-3 block w-full rounded-[5px] border border-line bg-page px-4 text-base font-light text-ink placeholder:text-stone outline-none transition-colors duration-200 focus:border-lavender-deep lg:text-u-20";
const inputClass = `${fieldClass} h-12 lg:h-u-56`;

const Field = ({ id, label, required, children }) => (
  <div>
    <label htmlFor={id} className={labelClass}>
      {label}
      {required && (
        <span aria-hidden="true" className="ml-1 text-stone">
          *
        </span>
      )}
    </label>
    {children}
  </div>
);

/**
 * mode "custom": made-to-order request (category + description)
 * categories: [{ slug, name }] for the category select
 */
const OrderForm = ({ mode = "custom", categories = [] }) => {
  const isCustom = mode === "custom";

  return (
    <form noValidate aria-describedby="order-form-note" className="space-y-7 lg:space-y-u-32">
      {isCustom && (
        <>
          <Field id="order-category" label="Category" required>
            <select id="order-category" name="category" required defaultValue="" className={`${inputClass} pr-10`}>
              <option value="" disabled>
                Choose a category
              </option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>

          <Field id="order-description" label="Describe what you'd like" required>
            <textarea
              id="order-description"
              name="description"
              required
              rows={5}
              maxLength={2000}
              placeholder="Texture, length, density, colour, cap size, timeline…"
              className={`${fieldClass} py-3 leading-relaxed`}
            />
          </Field>
        </>
      )}

      <Field id="order-name" label="Name" required>
        <input id="order-name" name="name" type="text" required maxLength={100} autoComplete="name" className={inputClass} />
      </Field>

      <div className="grid gap-7 sm:grid-cols-2 lg:gap-x-u-24">
        <Field id="order-email" label="Email" required>
          <input id="order-email" name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
        </Field>
        <Field id="order-phone" label="Phone" required>
          <input id="order-phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" className={inputClass} />
        </Field>
      </div>

      {/* Honeypot: hidden from people, filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="order-website">Website</label>
        <input id="order-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p id="order-form-note" className="text-sm font-light leading-relaxed text-stone">
        * Required. Your details are sent to {business.name} so we can reply to your order in chat.
      </p>

      {/* Phase 4 wires these buttons. Telegram is the primary channel. */}
      {/* Stacked: the labels are too long to sit side by side in the form column */}
      <div className="grid gap-3 lg:gap-u-16">
        <button
          type="button"
          className="flex h-14 items-center justify-center gap-3 rounded-[3px] border border-lavender-deep bg-lavender-deep font-serif text-xl uppercase text-page hover:bg-lavender-dark hover:border-lavender-dark transition-colors duration-200 lg:h-u-65 lg:text-u-24"
        >
          <TelegramLogo size={24} weight="light" aria-hidden="true" />
          Continue on Telegram
        </button>
        <button
          type="button"
          className="flex h-14 items-center justify-center gap-3 rounded-[3px] border border-lavender-deep text-lavender-deep font-serif text-xl uppercase hover:bg-lavender-deep hover:text-page transition-colors duration-200 lg:h-u-65 lg:text-u-24"
        >
          <WhatsappLogo size={24} weight="light" aria-hidden="true" />
          Continue on WhatsApp
        </button>
      </div>
    </form>
  );
};

export default OrderForm;
