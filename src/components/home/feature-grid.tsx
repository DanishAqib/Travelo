import type { ComponentType, SVGProps } from "react";

import { cx, stagger } from "@/components/ui";

export type Feature = {
  title: string;
  body: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

/** Three-column grid of light cards used by "Our Services" and "Why Choose Travelo". */
export function FeatureGrid({
  features,
  cardClassName,
  bodyClassName,
}: {
  features: Feature[];
  cardClassName: string;
  bodyClassName?: string;
}) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {features.map(({ title, body, icon: Icon }, index) => (
        <li
          key={title}
          style={stagger(index % 3)}
          className={cx(
            "reveal lift flex gap-4 rounded-2xl border border-line p-5 hover:border-maroon/20 sm:block sm:rounded-3xl sm:p-8",
            cardClassName,
          )}
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-maroon/8 text-maroon sm:size-14 sm:rounded-2xl">
            <Icon className="size-6 sm:size-7" />
          </span>
          <div>
            <h3 className="text-lg leading-6 font-extrabold text-ink sm:mt-5 sm:text-xl sm:leading-7">{title}</h3>
            <p className={cx("mt-1.5 text-[15px] leading-relaxed text-slate sm:mt-3", bodyClassName)}>{body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
