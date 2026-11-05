import { landDots, mapSize, regionDots } from "@/components/home/regions-map-data";
import { cx } from "@/components/ui";

// Positions as a percentage of the map. Labels stay a fixed size so they remain readable on phones.
const pins = [
  { name: "UK", flag: "🇬🇧", x: 9.9, y: 24.2, label: "bottom-2 ml-3" },
  { name: "Malta", flag: "🇲🇹", x: 29, y: 70.4, label: "top-full mt-3 -translate-x-1/2" },
  { name: "Pakistan", flag: "🇵🇰", x: 89.3, y: 82.6, label: "top-full mt-3 -translate-x-[78%]" },
];

/** Dotted map of the launch countries. They pulse in sync because all three launch together. */
export function RegionsMap({ className }: { className?: string }) {
  return (
    <div role="img" aria-label="Map highlighting the UK, Malta and Pakistan" className={cx("relative", className)}>
      <svg viewBox={`0 0 ${mapSize.width} ${mapSize.height}`} aria-hidden="true" className="block h-auto w-full">
        <g fill="none" stroke="#fff" strokeLinecap="round">
          <path d={landDots} strokeWidth="6" strokeOpacity="0.32" />
          <path d={regionDots} strokeWidth="9" className="map-glow" />
        </g>
      </svg>
      {pins.map((pin) => (
        <span key={pin.name} className="absolute" style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>
          <span className="absolute -inset-[7px] -translate-x-1/2 -translate-y-1/2">
            <span className="map-pulse absolute -inset-1.5 rounded-full bg-white/60" />
            <span className="absolute inset-0 rounded-full border-[3px] border-maroon bg-white" />
          </span>
          <span
            className={cx(
              "absolute left-0 rounded-full bg-maroon px-3 py-1 text-sm leading-5 font-bold whitespace-nowrap text-white",
              pin.label,
            )}
          >
            <span aria-hidden="true">{pin.flag}</span> {pin.name}
          </span>
        </span>
      ))}
    </div>
  );
}
