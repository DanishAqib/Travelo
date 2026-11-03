import { BigHeading, Block, ClosingCta, ContentPage, PageTitle } from "@/components/content-page";
import { CheckIcon } from "@/components/icons";
import { Accent, Button, cx, stagger } from "@/components/ui";
import { inboxes, mailtoWithDetails } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Become a Driver",
  description:
    "Drive with Travelo and set your own price. Accept a passenger's fare or send a counter-offer, and choose the journeys you take across the UK, Malta and Pakistan.",
});

const benefits = [
  {
    title: "Set your own price",
    text: "See the fare each passenger offers, then accept it or send a counter-offer. You are never stuck with a price set by an algorithm.",
    highlight: true,
  },
  {
    title: "Flexible working",
    text: "Choose when and where you drive. Work full-time or earn extra income around your own schedule.",
  },
  {
    title: "Choose your journeys",
    text: "You decide which requests to take, so every job is one that works for you.",
  },
  {
    title: "Support when you need it",
    text: "Our team is here to help you throughout your time driving with Travelo.",
  },
];

const requirements = [
  "Hold a valid driving licence",
  "Have the required vehicle documents",
  "Meet local licensing requirements",
  "Provide a safe and reliable vehicle",
  "Pass any necessary checks and verification",
];

const steps = [
  { title: "Register your interest", text: "Email us now and we will contact you when driver sign-ups open." },
  { title: "Verification", text: "We review your documents and complete the required checks." },
  { title: "Start driving", text: "Once approved, accept or counter fares on the journeys you want." },
];

const qualities = ["Reliable", "Professional", "Customer-focused", "Committed to excellent service"];

const card = "rounded-3xl border border-white/8 bg-night-700 p-6 sm:p-8";

export default function BecomeADriverPage() {
  return (
    <ContentPage>
      <PageTitle lead="With Travelo's bidding system, you choose the journeys and agree the price with each passenger. Coming soon to the UK, Malta and Pakistan.">
        Drive with <Accent>Travelo</Accent>
      </PageTitle>

      <div className="mx-auto mt-16 max-w-narrow px-5 sm:px-8">
        <Block>
          <BigHeading id="why-drive">Why drive with Travelo</BigHeading>
          <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <li
                key={benefit.title}
                style={stagger(index % 2)}
                className={cx("reveal", card, benefit.highlight && "surface-maroon border-brand/35 sm:col-span-2")}
              >
                {benefit.highlight ? (
                  <span className="mb-3 inline-block rounded-full bg-brand px-2.5 py-1 text-[10px] font-extrabold tracking-[0.06em] text-night-900 uppercase">
                    Coming soon
                  </span>
                ) : null}
                <h3 className="text-xl leading-7 font-extrabold">{benefit.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{benefit.text}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block>
          <BigHeading id="how-it-works">How it works</BigHeading>
          <ol className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} style={stagger(index)} className={cx("reveal", card)}>
                <span
                  aria-hidden="true"
                  className="flex size-10 items-center justify-center rounded-xl bg-maroon text-base font-extrabold"
                >
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg leading-7 font-extrabold">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block>
          <BigHeading id="requirements">Requirements</BigHeading>
          <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-[3fr_2fr]">
            <div className={card}>
              <h3 className="text-lg leading-7 font-extrabold">To drive with Travelo, you must:</h3>
              <ul className="mt-4 grid gap-3">
                {requirements.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-white/80">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-maroon"
                    >
                      <CheckIcon className="size-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-white/60">Requirements may vary depending on location.</p>
            </div>
            <div className={card}>
              <h3 className="text-lg leading-7 font-extrabold">Who can join?</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">
                Experienced professional drivers and people looking for a new opportunity who are:
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {qualities.map((quality) => (
                  <li
                    key={quality}
                    className="rounded-full border border-brand/30 bg-maroon/20 px-3 py-1.5 text-sm font-semibold"
                  >
                    {quality}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Block>
      </div>

      <ClosingCta
        className="mt-24"
        heading={
          <>
            <BigHeading id="ready-to-start">Ready to start?</BigHeading>
            <p className="mt-5 max-w-[560px] text-lg leading-relaxed text-white/70">
              Driver sign-ups open closer to launch. Register your interest and we will be in touch.
            </p>
          </>
        }
        action={
          <div className="mt-10 flex flex-col items-center gap-3">
            <Button href={mailtoWithDetails("drivers")}>Register your interest</Button>
            <p className="text-sm text-white/60">{inboxes.drivers.address}</p>
          </div>
        }
      />
    </ContentPage>
  );
}
