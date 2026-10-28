import type { ComponentType, ReactNode, SVGProps } from "react";

import { BuildingIcon, InfoIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { Pill, stagger } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact Travelo Services for bookings, account enquiries, payments, lost property, complaints or general enquiries. Call 0151 650 0000, 8am to 8pm.",
});

const { contact } = site;

const cards: { label: string; icon: ComponentType<SVGProps<SVGSVGElement>>; value: ReactNode }[] = [
  {
    label: "Email",
    icon: MailIcon,
    value: (
      <a href={`mailto:${contact.email}`} className="break-all hover:text-pink">
        {contact.email}
      </a>
    ),
  },
  {
    label: "Phone",
    icon: PhoneIcon,
    value: (
      <a href={`tel:${contact.phoneE164}`} className="hover:text-pink">
        {contact.phone}
      </a>
    ),
  },
  {
    label: "Registered Address",
    icon: MapPinIcon,
    value: (
      <address className="not-italic">
        {site.name} {contact.address.postalCode},
        <br />
        {contact.address.country}
      </address>
    ),
  },
  { label: "Company", icon: BuildingIcon, value: site.name },
];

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

        <ul className="mt-16 grid gap-4 sm:grid-cols-2">
          {cards.map(({ label, icon: Icon, value }, index) => (
            <li
              key={label}
              style={stagger(index % 2)}
              className="reveal lift flex gap-5 rounded-2xl border border-white/7 bg-[linear-gradient(180deg,#141414_0%,#0f0f0f_100%)] p-6 shadow-[0_4px_24px_rgb(0_0_0/0.35)]"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-maroon/27 bg-maroon/13 text-pink">
                <Icon className="size-[22px]" />
              </span>
              <div className="min-w-0">
                <p className="pb-1 text-[11px] leading-[16.5px] font-extrabold tracking-[0.1em] text-white/35 uppercase">
                  {label}
                </p>
                <div className="text-sm leading-[22.75px] font-semibold">{value}</div>
              </div>
            </li>
          ))}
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
                We aim to respond to all enquiries as quickly as possible.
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
      </div>
    </div>
  );
}
