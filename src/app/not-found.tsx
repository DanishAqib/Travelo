import type { Metadata } from "next";

import { Button, Pill } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-night-800 bg-[radial-gradient(60%_60%_at_50%_30%,rgb(107_15_26/0.18)_0%,transparent_70%)] px-5 pt-32 pb-24 text-center">
      <div className="flex flex-col items-center">
        <Pill>Error 404</Pill>
        <h1 className="mt-6 text-5xl leading-[1.1] font-extrabold tracking-[-0.025em] sm:text-7xl">
          Wrong <span className="accent-mark">turn</span>
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed font-medium text-white/90">
          The page you’re looking for doesn’t exist or has moved. Let’s get you back on the road.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/">Back to Home</Button>
          <Button href="/contact" variant="ghost">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
