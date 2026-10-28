import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { Accent, stagger } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Services",
  description:
    "Local journeys, airport transfers, scheduled rides, instant bookings, executive travel, corporate accounts, fleet services and multi-stop journeys with Travelo.",
});

const services = [
  {
    id: "local-journeys",
    title: "Local Journeys",
    kicker: "Travel with ease wherever you need to go",
    text: "From everyday trips to important appointments, Travelo provides reliable transport solutions that fit your schedule.",
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers",
    kicker: "Start and finish your journey stress-free.",
    text: "Our airport transfer service provides comfortable and dependable transport to and from airports, helping you arrive on time and travel with confidence.",
  },
  {
    id: "scheduled-rides",
    title: "Scheduled Rides",
    kicker: "Plan your journey in advance.",
    text: "Book your transport ahead of time and enjoy a smooth, organised travel experience.",
  },
  {
    id: "instant-bookings",
    title: "Instant Bookings",
    kicker: "Need a ride quickly? We’re ready when you are.",
    text: "Our booking system helps connect you with available drivers for convenient and efficient journeys.",
  },
  {
    id: "executive-travel",
    title: "Executive Travel",
    kicker: "Professional travel for important occasions.",
    text: "Enjoy a premium transport experience with comfort, reliability and professional service.",
  },
  {
    id: "corporate-accounts",
    title: "Corporate Accounts",
    kicker: "Transport solutions for businesses.",
    text: "Travelo helps businesses manage their travel needs with reliable transport options for employees, clients and events.",
  },
  {
    id: "fleet-services",
    title: "Fleet Services",
    kicker: "Transport options for every requirement.",
    text: "Our fleet solutions provide suitable vehicles for different journey types, group sizes and customer needs.",
  },
  {
    id: "multi-stop-journeys",
    title: "Multi-Stop Journeys",
    kicker: "More destinations, one simple booking.",
    text: "Whether you have multiple stops or a longer itinerary, Travelo helps make your journey convenient and hassle-free.",
  },
];

const kickerClass = "text-sm leading-[26px] text-maroon uppercase underline underline-offset-2 sm:text-base";

export default function ServicesPage() {
  return (
    <ContentPage className="lg:pt-[134px]">
      <header className="reveal mx-auto max-w-[960px] px-5 text-center sm:px-8">
        <h1 className="text-[44px] leading-[1.5] font-extrabold tracking-[-0.025em] sm:text-[56px]">Our Services</h1>
        <p className={`${kickerClass} mt-5`}>Reliable transport solutions designed around your journey</p>
        <p className="mx-auto mt-[26px] max-w-[560px] text-base leading-[26px] text-white/45">
          At Travelo, we provide safe, comfortable and convenient transport services for individuals, families and
          businesses. Whether you need a quick local trip or a planned journey, we are here to help.
        </p>
      </header>

      <ul className="mx-auto mt-32 grid w-full max-w-[1551px] gap-8 px-5 md:grid-cols-2 md:gap-x-10 lg:gap-x-16 xl:gap-x-[290px] xl:px-[60px]">
        {services.map((service, index) => (
          <li
            key={service.id}
            id={service.id}
            style={stagger(index % 2)}
            className="reveal lift flex min-h-[227px] scroll-mt-28 flex-col items-center justify-start rounded-[54px] bg-night-500/45 px-8 pt-4 pb-8 text-center"
          >
            <h2 className="text-[32px] leading-[60px] font-extrabold tracking-[-0.035em] sm:text-[40px] sm:leading-[84px]">
              {service.title}
            </h2>
            <p className={kickerClass}>{service.kicker}</p>
            <p className="mt-[26px] max-w-[460px] text-base leading-[26px] text-white/45">{service.text}</p>
          </li>
        ))}
      </ul>

      <section className="reveal mt-20 flex flex-col items-center px-5 text-center">
        <h2 className="text-[28px] leading-[26px] font-extrabold text-maroon uppercase underline underline-offset-4 sm:text-[32px]">
          Ready to Travel?
        </h2>
        <p className="mt-[26px] text-xl leading-[1.3] font-semibold sm:text-2xl">
          Book your journey with <Accent>Travelo</Accent> today and experience safe, reliable transport.
        </p>
        <Link
          href="/#download"
          className="mt-2 inline-block py-2 text-base leading-[26px] font-extrabold text-white/45 underline underline-offset-4 hover:text-white"
        >
          Book Now
        </Link>
      </section>
    </ContentPage>
  );
}
