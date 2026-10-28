import { BigHeading, Block, ClosingCta, ContentPage, Kicker, PageTitle, Prose } from "@/components/content-page";
import { Accent } from "@/components/ui";
import { inboxes, mailtoWithDetails } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Become a Driver",
  description:
    "Drive with Travelo and earn on your schedule. Flexible working, reliable earnings and support when you need it across the UK, Malta and Pakistan.",
});

const benefits = [
  {
    title: "Flexible Working",
    text: "Choose when and where you drive. Whether you want to work full-time or earn extra income, Travelo gives you the flexibility you need.",
  },
  {
    title: "Reliable Earnings",
    text: "Grow your income by completing journeys for customers who need safe, comfortable and professional transport.",
  },
  {
    title: "Be Part of Travelo",
    text: "Join a trusted transport service focused on quality, reliability and excellent customer experiences.",
  },
  {
    title: "Support When You Need It",
    text: "Our team is here to support you throughout your journey with Travelo.",
  },
];

const requirements = [
  "Hold a valid driving licence",
  "Have the required vehicle documents",
  "Meet local licensing requirements",
  "Provide a safe and reliable vehicle",
  "Pass any necessary checks and verification processes",
];

const steps = [
  { title: "Apply Online", text: "Complete your driver application and provide your details." },
  { title: "Verification", text: "We’ll review your documents and complete the required checks." },
  { title: "Start Driving", text: "Once approved, you can begin accepting journeys and providing transport services." },
];

const qualities = ["Reliable", "Professional", "Customer-focused", "Committed to providing excellent service"];

export default function BecomeADriverPage() {
  return (
    <ContentPage>
      <PageTitle lead="Earn on your schedule. Join a growing transport network and provide reliable journeys for customers across the UK, Malta and Pakistan">
        Become a Driver with <Accent>Travelo</Accent>
      </PageTitle>

      <div className="mt-14">
        <Block>
          <BigHeading id="why-drive">Why Drive with Travelo</BigHeading>
          <Prose className="mt-20 text-white/55">
            <div>
              {benefits.map((benefit) => (
                <div key={benefit.title}>
                  <Kicker as="h3">{benefit.title}</Kicker>
                  <p>{benefit.text}</p>
                </div>
              ))}
            </div>
          </Prose>
        </Block>

        <Block className="mt-28">
          <BigHeading id="requirements">Driver Requirements</BigHeading>
          <Prose className="mt-24">
            <p className="text-white/55">To become a Travelo Driver, you must:</p>
            <ul className="text-maroon">
              {requirements.map((item) => (
                <li key={item} className="pl-1">
                  {item}
                </li>
              ))}
            </ul>
            <p className="!mt-1 text-[13px] leading-[30.875px] text-maroon">
              (Requirements may vary depending on location.)
            </p>
          </Prose>
        </Block>

        <Block className="mt-24">
          <BigHeading id="how-it-works">How it Works</BigHeading>
          <Prose className="mt-24">
            <ol className="flex flex-col gap-[30.875px]">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <h3 className="text-maroon">
                    {index + 1}. {step.title}
                  </h3>
                  <p className="text-white/55">{step.text}</p>
                </li>
              ))}
            </ol>
          </Prose>
        </Block>

        <Block className="mt-24">
          <BigHeading id="who-can-join">Who can Join?</BigHeading>
          <Prose className="mt-24">
            <p className="text-white/45">
              Whether you are an experienced professional driver or looking for a new opportunity, Travelo welcomes
              drivers who are:
            </p>
            <ul className="flex list-disc flex-col gap-[30.875px] pl-8 text-maroon marker:text-maroon">
              {qualities.map((quality) => (
                <li key={quality}>{quality}</li>
              ))}
            </ul>
          </Prose>
        </Block>

        <ClosingCta
          className="mt-8"
          buttonClassName="mt-24"
          heading={
            <>
              <BigHeading id="ready-to-start">Ready to Start?</BigHeading>
              <p className="mt-12 max-w-[610px] text-2xl leading-[1.1] text-maroon sm:text-[32px]">
                Join Travelo today and become part of a growing transport network.
              </p>
              <p className="mt-6 text-base leading-relaxed text-white/45">
                Questions about driving with Travelo? Email{" "}
                <a href={mailtoWithDetails("drivers")} className="font-semibold text-pink hover:underline">
                  {inboxes.drivers.address}
                </a>
              </p>
            </>
          }
        />
      </div>
    </ContentPage>
  );
}
