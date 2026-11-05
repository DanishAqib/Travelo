import { PageHeader } from "@/components/content-page";
import { ContactForm } from "@/components/contact-form";
import { InfoIcon, MailIcon, MapPinIcon } from "@/components/icons";
import { Pill, stagger } from "@/components/ui";
import { inboxes, mailtoWithDetails, type Inbox } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact Travelo Services for bookings, account enquiries, payments, lost property, complaints, driver support or business enquiries across the UK, Malta and Pakistan.",
});

const emailCards: { inbox: Inbox; title: string; detail: string }[] = [
  { inbox: "support", title: "Passenger support", detail: "Bookings, payments, lost property & complaints" },
  { inbox: "drivers", title: "Driver support", detail: "Applications, documents & driver accounts" },
  { inbox: "info", title: "General & business", detail: "Corporate accounts, partnerships & press" },
];

const cardClass =
  "reveal lift flex gap-4 rounded-2xl border border-line bg-mist p-5 hover:border-maroon sm:gap-5 sm:p-6";
const iconClass = "flex size-11 shrink-0 items-center justify-center rounded-xl bg-maroon text-white";
const labelClass = "pb-1 text-sm leading-5 font-bold text-ink";

export default function ContactPage() {
  return (
    <div className="bg-white text-ink">
      <PageHeader>
        <Pill>Get in touch</Pill>
        <h1 className="mt-5 text-[44px] leading-[1.15] font-extrabold tracking-[-0.025em] sm:text-[56px]">
          Contact Us
        </h1>
        <p className="mx-auto mt-4 max-w-[600px] text-[17px] leading-relaxed font-medium text-white/90">
          Our support team is here to help with bookings, account enquiries, payments, lost property, complaints, or any
          general enquiries. We&apos;d love to hear from you.
        </p>
      </PageHeader>

      <div className="mx-auto w-full max-w-narrow px-5 py-12 scheme-light sm:px-8 sm:py-20">
        <ul className="grid gap-4 md:grid-cols-3">
          {emailCards.map(({ inbox, title, detail }, index) => (
            <li key={inbox} style={stagger(index)} className={`${cardClass} md:flex-col md:gap-4`}>
              <span className={iconClass}>
                <MailIcon className="size-[22px]" />
              </span>
              <div className="min-w-0">
                <p className={labelClass}>{title}</p>
                <a
                  href={mailtoWithDetails(inbox)}
                  className="text-[15px] leading-6 font-bold break-all text-maroon underline underline-offset-2"
                >
                  {inboxes[inbox].address}
                </a>
                <p className="mt-1 text-[15px] leading-snug text-slate">{detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <div style={stagger(0)} className={`${cardClass} mt-4`}>
          <span className={iconClass}>
            <MapPinIcon className="size-[22px]" />
          </span>
          <div>
            <p className={labelClass}>Location</p>
            <p className="text-base leading-6 font-bold">{site.contact.location}</p>
            <p className="mt-1 text-[15px] leading-snug text-slate">Coming soon to the UK, Malta and Pakistan</p>
          </div>
        </div>

        <section aria-labelledby="support-title" className="surface-maroon reveal mt-6 rounded-2xl p-6 sm:p-8">
          <div className="flex gap-4">
            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-maroon">
              <InfoIcon className="size-[18px]" />
            </span>
            <div>
              <h2 id="support-title" className="text-lg leading-6 font-extrabold">
                Customer Support
              </h2>
              <p className="mt-2 text-base leading-relaxed text-white">
                We aim to respond to all enquiries as quickly as possible. When emailing us directly, please include{" "}
                <span className="font-bold">your country</span> and{" "}
                <span className="font-bold">booking or reference number</span> so we can help faster.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="form-title"
          className="reveal mt-6 rounded-3xl border border-line bg-mist p-5 sm:p-10"
        >
          <h2 id="form-title" className="text-2xl leading-8 font-extrabold">
            Send us a message
          </h2>
          <p className="mt-2 mb-6 text-base leading-relaxed text-slate">
            Tell us where you are and what it&apos;s about, and we&apos;ll pass it straight to the right team.
          </p>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
