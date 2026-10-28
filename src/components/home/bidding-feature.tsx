import { CheckIcon, XIcon, ZapIcon } from "@/components/icons";
import { Accent, Button, CheckList, Pill } from "@/components/ui";

const steps = [
  "Enter your pickup and destination details",
  "Receive offers from multiple nearby drivers instantly",
  "Compare prices, ratings, vehicle types and ETAs",
  "Choose your preferred offer — or counter-offer for better value",
  "Confirm your journey and travel with full confidence",
];

const comparison = [
  "Multiple Driver Offers",
  "Price Comparison",
  "Bid Negotiation",
  "Your Driver Choice",
  "Best Market Price",
  "Full Passenger Control",
];

export function BiddingFeature() {
  return (
    <section
      id="bidding"
      aria-labelledby="bidding-title"
      className="relative overflow-hidden bg-night-750 bg-[radial-gradient(698px_522px_at_15%_50%,rgb(107_15_26/0.22)_0%,transparent_60%)] py-24 lg:py-28"
    >
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="reveal">
          <Pill>Our Core Innovation</Pill>
          <h2 id="bidding-title" className="mt-6 text-[40px] leading-[1.25] font-extrabold sm:text-[56px]">
            The Power of
            <br />
            <Accent>Driver Bidding</Accent>
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed text-white/50 sm:text-lg">
            Traditional taxi apps give you one price — take it or leave it. Travelo changes everything. With our bidding
            system, drivers compete for your business, delivering better prices and better service every single time.
          </p>
          <CheckList
            items={steps}
            className="mt-8 gap-4 text-[15px] leading-[24.375px] text-white/65"
            itemClassName="gap-4"
          />
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#how-it-works" variant="solid" className="py-3.5">
              Learn More<span className="sr-only"> about how bidding works</span>
            </Button>
            <Button href="/services" variant="outline" className="py-3.5">
              See It in Action
            </Button>
          </div>
        </div>

        <div className="reveal overflow-hidden rounded-3xl border border-white/7 bg-night-600">
          <div className="border-b border-white/6 p-7">
            <h3 className="text-xl leading-7 font-extrabold">Why Travelo Wins</h3>
            <p className="mt-1 text-sm leading-5 text-white/35">The clear difference, side by side</p>
          </div>
          <div className="p-7">
            <table className="w-full table-fixed text-left">
              <caption className="sr-only">Travelo compared with standard taxi apps</caption>
              <thead>
                <tr className="text-[10px] leading-[15px] font-extrabold tracking-[0.05em] uppercase">
                  <th scope="col" className="w-[40%] pb-5 font-extrabold text-white/25 sm:w-1/3">
                    Feature
                  </th>
                  <th scope="col" className="pb-5 text-center font-extrabold text-white/25">
                    Standard Apps
                  </th>
                  <th scope="col" className="pb-5 text-center font-extrabold text-maroon">
                    Travelo
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((feature) => (
                  <tr key={feature} className="border-t border-white/5">
                    <th scope="row" className="py-3.5 text-[13px] leading-[19.5px] font-medium text-white/55">
                      {feature}
                    </th>
                    <td className="py-3.5">
                      <XIcon className="mx-auto size-[11px] text-[#82181a]" />
                      <span className="sr-only">Not available</span>
                    </td>
                    <td className="py-3.5">
                      <CheckIcon className="mx-auto size-[13px] text-pink" />
                      <span className="sr-only">Included</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 pb-6">
            <div className="flex items-center gap-4 rounded-2xl border border-maroon/20 bg-maroon/9 p-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-maroon">
                <ZapIcon className="size-[18px] text-white" />
              </span>
              <div>
                <p className="text-sm leading-5 font-bold">Save up to 40% per trip</p>
                <p className="text-xs leading-4 text-white/40">When drivers compete, you win</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
