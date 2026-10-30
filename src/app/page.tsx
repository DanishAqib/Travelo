import { AppDownload } from "@/components/home/app-download";
import { AutoAccept } from "@/components/home/auto-accept";
import { BiddingFeature } from "@/components/home/bidding-feature";
import { BiddingLaunch } from "@/components/home/bidding-launch";
import { FinalCta } from "@/components/home/final-cta";
import { GlobalExpansion } from "@/components/home/global-expansion";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Services } from "@/components/home/services";
import { WhyTravelo } from "@/components/home/why-travelo";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ description: site.description });

export default function HomePage() {
  return (
    <>
      <Hero />
      <BiddingLaunch />
      <HowItWorks />
      <BiddingFeature />
      <AutoAccept />
      <AppDownload />
      <Services />
      <GlobalExpansion />
      <WhyTravelo />
      <FinalCta />
    </>
  );
}
