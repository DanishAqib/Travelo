import { ClosingCta, ContentPage, PageHeader } from "@/components/content-page";
import { Button, stagger } from "@/components/ui";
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

export default function ServicesPage() {
  return (
    <ContentPage>
      <PageHeader>
        <h1 className="text-[44px] leading-[1.15] font-extrabold tracking-[-0.025em] sm:text-[56px]">Our Services</h1>
        <p className="mt-4 text-lg leading-7 font-bold text-white sm:text-xl">
          Reliable transport solutions designed around your journey
        </p>
        <p className="mx-auto mt-4 max-w-[600px] text-[17px] leading-relaxed text-white/90">
          At Travelo, we provide safe, comfortable and convenient transport services for individuals, families and
          businesses. Whether you need a quick local trip or a planned journey, we are here to help.
        </p>
      </PageHeader>

      <ul className="mx-auto grid w-full max-w-site gap-4 px-5 py-14 sm:gap-6 sm:px-8 sm:py-24 md:grid-cols-2">
        {services.map((service, index) => (
          <li
            key={service.id}
            id={service.id}
            style={stagger(index % 2)}
            className="reveal lift scroll-mt-28 rounded-3xl border border-line bg-mist p-6 hover:border-maroon sm:p-8"
          >
            <h2 className="text-[26px] leading-8 font-extrabold tracking-[-0.02em] text-ink sm:text-3xl sm:leading-9">
              {service.title}
            </h2>
            <p className="mt-2 text-[17px] leading-6 font-bold text-maroon">{service.kicker}</p>
            <p className="mt-3 text-base leading-relaxed text-slate">{service.text}</p>
          </li>
        ))}
      </ul>

      <ClosingCta
        heading={
          <>
            <h2 className="text-[30px] leading-tight font-extrabold sm:text-[44px]">Ready to Travel?</h2>
            <p className="mt-5 text-lg leading-relaxed font-medium text-white sm:text-xl">
              Book your journey with Travelo today and experience safe, reliable transport.
            </p>
          </>
        }
        action={
          <Button href="/#download" variant="white" className="mt-8">
            Book Now
          </Button>
        }
      />
    </ContentPage>
  );
}
