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
  { flag: "🇬🇧", name: "United Kingdom", text: "Coming soon: dependable transport for local communities." },
  { flag: "🇲🇹", name: "Malta", text: "Coming soon: convenient travel for visitors and residents." },
  { flag: "🇵🇰", name: "Pakistan", text: "Coming soon: safe and accessible transport for passengers." },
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

      <Block className="pb-0 sm:pb-0">
        <Prose className="text-center">
          <p>
            At Travelo, we are committed to making every journey simple, comfortable, and dependable. From everyday
            trips to important occasions, we provide transport services designed around our customers’ needs.
          </p>
        </Prose>
      </Block>

      <div>
        <Block>
          <BigHeading id="who-we-are">Who We Are</BigHeading>
          <Prose className="mt-8 text-center sm:mt-12">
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

        <Block tone="mist">
          <BigHeading id="our-mission">Our Mission</BigHeading>
          <Prose className="mt-8 text-center sm:mt-12">
            <Kicker as="h3">Making Every Journey Count</Kicker>
            <p>Our mission is to deliver:</p>
            <ul className="flex flex-col gap-5">
              {mission.map((item) => (
                <li key={item.term}>
                  <strong className="font-extrabold text-maroon">{item.term}</strong> — {item.text}
                </li>
              ))}
            </ul>
          </Prose>
        </Block>

        <Block tone="dark">
          <BigHeading id="our-locations">Regions</BigHeading>
          <Prose className="mt-8 text-center sm:mt-12">
            <Kicker as="h3">UK · Malta · Pakistan</Kicker>
            <p>Travelo is launching in all three countries at the same time:</p>
            <ul className="flex flex-col gap-5">
              {locations.map((location) => (
                <li key={location.name}>
                  <strong className="font-extrabold text-white">
                    <span aria-hidden="true">{location.flag}</span> {location.name}
                  </strong>
                  <br />
                  {location.text}
                </li>
              ))}
            </ul>
          </Prose>
          <div className="mt-10 flex justify-center">
            <Button href="/services" variant="white" size="lg">
              Learn More<span className="sr-only"> about our services</span>
            </Button>
          </div>
        </Block>

        <Block>
          <BigHeading id="why-choose-travelo">Why Choose Travelo?</BigHeading>
          <Prose className="mt-8 text-center sm:mt-12">
            <Kicker as="h3">A Service You Can Trust</Kicker>
            <dl className="flex flex-col gap-5">
              {reasons.map((reason) => (
                <div key={reason.title}>
                  <dt className="font-extrabold text-maroon">{reason.title}</dt>
                  <dd>{reason.text}</dd>
                </div>
              ))}
            </dl>
          </Prose>
        </Block>

        <ClosingCta
          heading={
            <>
              <h2 className="text-[30px] leading-tight font-extrabold sm:text-[44px]">
                Your Journey Starts With Travelo
              </h2>
              <p className="mt-5 text-lg leading-relaxed font-medium text-white sm:text-xl">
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
