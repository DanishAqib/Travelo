import { ContactForm } from "@/components/contact-form";
import { InfoIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { Pill, stagger } from "@/components/ui";
import { inboxes, mailtoWithDetails, type Inbox } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact Travelo Services for bookings, account enquiries, payments, lost property, complaints, driver support or business enquiries across the UK, Malta and Pakistan.",
});

const { contact } = site;

const emailCards: { inbox: Inbox; title: string; detail: string }[] = [
  { inbox: "support", title: "Passenger support", detail: "Bookings, payments, lost property & complaints" },
  { inbox: "drivers", title: "Driver support", detail: "Applications, documents & driver accounts" },
  { inbox: "info", title: "General & business", detail: "Corporate accounts, partnerships & press" },
];

const cardClass =
  "reveal lift flex gap-5 rounded-2xl border border-white/7 bg-[linear-gradient(180deg,#141414_0%,#0f0f0f_100%)] p-6 shadow-[0_4px_24px_rgb(0_0_0/0.35)]";
const iconClass =
  "flex size-11 shrink-0 items-center justify-center rounded-xl border border-maroon/27 bg-maroon/13 text-pink";
const labelClass = "pb-1 text-[11px] leading-[16.5px] font-extrabold tracking-[0.1em] text-white/35 uppercase";

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden bg-night-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[861px] bg-[radial-gradient(70%_60%_at_50%_0%,rgb(107_15_26/0.1)_0%,transparent_60%)]"
      />
      <div className="relative mx-auto w-full max-w-narrow px-5 pt-32 pb-24 sm:px-8 lg:pt-36 lg:pb-32">
        <header className="reveal flex flex-col items-center text-center">
          <Pill className="px-4 text-[11px] leading-[16.5px] tracking-[0.1em]">Get in touch</Pill>
          <h1 className="mt-6 text-[44px] leading-[1.5] font-extrabold tracking-[-0.025em] sm:text-[56px]">
            Contact Us
          </h1>
          <p className="mt-5 max-w-[576px] text-base leading-relaxed text-white/45">
            Our support team is here to help with bookings, account enquiries, payments, lost property, complaints, or
            any general enquiries. We&apos;d love to hear from you.
          </p>
        </header>

        <ul className="mt-16 grid gap-4 md:grid-cols-3">
          {emailCards.map(({ inbox, title, detail }, index) => (
            <li key={inbox} style={stagger(index)} className={`${cardClass} md:flex-col md:gap-4`}>
              <span className={iconClass}>
                <MailIcon className="size-[22px]" />
              </span>
              <div className="min-w-0">
                <p className={labelClass}>{title}</p>
                <a
                  href={mailtoWithDetails(inbox)}
                  className="text-sm leading-[22.75px] font-semibold break-all hover:text-pink"
                >
                  {inboxes[inbox].address}
                </a>
                <p className="mt-1 text-xs leading-relaxed text-white/40">{detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          <li style={stagger(0)} className={cardClass}>
            <span className={iconClass}>
              <PhoneIcon className="size-[22px]" />
            </span>
            <div>
              <p className={labelClass}>Phone</p>
              <a href={`tel:${contact.phoneE164}`} className="text-sm leading-[22.75px] font-semibold hover:text-pink">
                {contact.phone}
              </a>
              <p className="mt-1 text-xs leading-relaxed text-white/40">Lines open {contact.supportHours}</p>
            </div>
          </li>
          <li style={stagger(1)} className={cardClass}>
            <span className={iconClass}>
              <MapPinIcon className="size-[22px]" />
            </span>
            <div>
              <p className={labelClass}>Registered Address</p>
              <address className="text-sm leading-[22.75px] font-semibold not-italic">
                {site.name} {contact.address.postalCode},
                <br />
                {contact.address.country}
              </address>
            </div>
          </li>
        </ul>

        <section
          aria-labelledby="support-title"
          className="reveal mt-8 rounded-2xl border border-maroon/33 bg-[linear-gradient(135deg,rgb(74_10_18/0.33)_0%,rgb(44_13_16/0.5)_25%,rgb(30_14_16/0.67)_50%,#0f0f0f_100%)] p-8 shadow-[inset_0_1px_0_rgb(107_15_26/0.19),0_8px_40px_rgb(107_15_26/0.094)]"
        >
          <div className="flex gap-4">
            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border border-maroon/33 bg-maroon/19 text-pink">
              <InfoIcon className="size-[18px]" />
            </span>
            <div>
              <h2 id="support-title" className="text-base leading-6 font-extrabold">
                Customer Support
              </h2>
              <p className="mt-2 text-sm leading-[22.75px] text-white/50">
                We aim to respond to all enquiries as quickly as possible. When emailing us directly, please include{" "}
                <span className="font-semibold text-white/70">your country</span> and{" "}
                <span className="font-semibold text-white/70">booking or reference number</span> so we can help faster.
              </p>
              <p className="mt-1 text-sm leading-[22.75px] text-white/50">
                For urgent booking enquiries, please call{" "}
                <a href={`tel:${contact.phoneE164}`} className="font-bold text-pink hover:underline">
                  {contact.phone}
                </a>{" "}
                — lines are open <span className="font-semibold text-white/70">{contact.supportHours}</span>.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="form-title"
          className="reveal mt-8 rounded-3xl border border-white/7 bg-[linear-gradient(180deg,#141414_0%,#0e0e0e_100%)] p-6 shadow-[0_4px_24px_rgb(0_0_0/0.35)] sm:p-10"
        >
          <h2 id="form-title" className="text-2xl leading-8 font-extrabold">
            Send us a message
          </h2>
          <p className="mt-2 mb-8 text-sm leading-relaxed text-white/45">
            Tell us where you are and what it&apos;s about, and we&apos;ll pass it straight to the right team.
          </p>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
