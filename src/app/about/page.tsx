import { BigHeading, Block, ClosingCta, ContentPage, Kicker, PageTitle, Prose } from "@/components/content-page";
import { Accent, Button } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Travelo connects people through safe, reliable and convenient transport across the United Kingdom, Malta and Pakistan. Learn who we are and what drives us.",
});

const mission = [
  { term: "Reliable journeys", text: "getting you where you need to be, when you need to be there." },
  { term: "Professional service", text: "friendly, respectful, and customer-focused experiences." },
  { term: "Accessible transport", text: "helping people travel with ease across different locations." },
];

const locations = [
  { flag: "🇬🇧", name: "United Kingdom", text: "Providing dependable transport solutions for local communities." },
  { flag: "🇲🇹", name: "Malta", text: "Supporting visitors and residents with convenient travel options." },
  { flag: "🇵🇰", name: "Pakistan", text: "Connecting customers with safe and accessible transport services." },
];

const reasons = [
  { title: "Safety First", text: "We prioritise customer safety and professionalism throughout every journey." },
  { title: "Customer Focused", text: "Your comfort and satisfaction are at the heart of what we do." },
  { title: "Reliable & Convenient", text: "We aim to make booking and travelling as smooth as possible." },
];

export default function AboutPage() {
  return (
    <ContentPage>
      <PageTitle lead="Connecting people through safe, reliable, and convenient transport solutions.">
        About <Accent>Travelo</Accent>
      </PageTitle>

      <Prose className="mt-24 text-center">
        <p>
          At Travelo, we are committed to making every journey simple, comfortable, and dependable. From everyday trips
          to important occasions, we provide transport services designed around our customers’ needs.
        </p>
      </Prose>

      <div className="mt-16">
        <Block>
          <BigHeading id="who-we-are">Who We Are</BigHeading>
          <Prose className="mt-16 text-center">
            <Kicker as="h3">More Than Just Transport</Kicker>
            <p>
              Travelo is a growing transport service built around one simple goal — making travel easier for everyone.
            </p>
            <p>
              We believe that every journey matters. Whether you’re travelling for work, visiting family, attending an
              event, or exploring somewhere new, our mission is to provide a professional and stress-free experience
              from start to finish.
            </p>
          </Prose>
        </Block>

        <Block>
          <BigHeading id="our-mission">Our Mission</BigHeading>
          <Prose className="mt-16 text-center">
            <Kicker as="h3">Making Every Journey Count</Kicker>
            <p>Our mission is to deliver:</p>
            <ul className="flex flex-col gap-[30.875px]">
              {mission.map((item) => (
                <li key={item.term}>
                  <Accent>{item.term}</Accent> — {item.text}
                </li>
              ))}
            </ul>
          </Prose>
        </Block>

        <Block>
          <BigHeading id="our-locations">Our Locations</BigHeading>
          <Prose className="mt-16 text-center">
            <Kicker as="h3">Serving Communities Across the World</Kicker>
            <p>Travelo is expanding its services across:</p>
            <ul className="flex flex-col gap-[30.875px]">
              {locations.map((location) => (
                <li key={location.name}>
                  <span aria-hidden="true">{location.flag}</span> {location.name}
                  <br />
                  {location.text}
                </li>
              ))}
            </ul>
          </Prose>
          <div className="mt-14 flex justify-center">
            <Button href="/services" variant="solid" className="px-12 py-2.5 text-[19px] leading-[25px]">
              Learn More<span className="sr-only"> about our services</span>
            </Button>
          </div>
        </Block>

        <Block>
          <BigHeading id="why-choose-travelo">Why Choose Travelo?</BigHeading>
          <Prose className="mt-16 text-center">
            <Kicker as="h3">A Service You Can Trust</Kicker>
            <dl className="flex flex-col gap-[30.875px]">
              {reasons.map((reason) => (
                <div key={reason.title}>
                  <dt className="text-maroon">{reason.title}</dt>
                  <dd className="text-white/45">{reason.text}</dd>
                </div>
              ))}
            </dl>
          </Prose>
        </Block>

        <ClosingCta
          heading={
            <>
              <h2 className="text-[28px] leading-tight font-extrabold uppercase underline decoration-[0.1em] underline-offset-[0.2em] sm:text-[40px]">
                Your Journey Starts With Travelo
              </h2>
              <p className="mt-8 max-w-[800px] text-[17px] leading-[30.875px] text-white/45 sm:text-[19px]">
                Whether you’re travelling across town or planning a longer journey, Travelo is here to help you get
                there.
              </p>
            </>
          }
        />
      </div>
    </ContentPage>
  );
}
