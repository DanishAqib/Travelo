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
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {features.map(({ title, body, icon: Icon }, index) => (
        <li
          key={title}
          style={stagger(index % 3)}
          className={cx("reveal lift rounded-3xl border border-line p-8 hover:border-maroon/20", cardClassName)}
        >
          <span className="flex size-14 items-center justify-center rounded-2xl bg-maroon/7 text-maroon">
            <Icon className="size-7" />
          </span>
          <h3 className="mt-5 text-xl leading-7 font-extrabold text-ink">{title}</h3>
          <p className={cx("mt-3 text-[15px] leading-[24.375px] text-mute", bodyClassName)}>{body}</p>
        </li>
      ))}
    </ul>
  );
}
