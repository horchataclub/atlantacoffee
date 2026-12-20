import React from "react";
import ratingScale from "../data/ratingScale.json";

// Lucide icons (https://lucide.dev), 24x24, stroke-based.
const ICON_PATHS = {
  wifi: [
    "M12 20h.01",
    "M2 8.82a15 15 0 0 1 20 0",
    "M5 12.859a10 10 0 0 1 14 0",
    "M8.5 16.429a5 5 0 0 1 7 0",
  ],
  outlets: [
    "M12 22v-5",
    "M9 8V2",
    "M15 8V2",
    "M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z",
  ],
  density: [
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    "M22 21v-2a4 4 0 0 0-3-3.87",
    "M16 3.13a4 4 0 0 1 0 7.75",
  ],
  comfort: [
    "M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3",
    "M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",
    "M5 18v2",
    "M19 18v2",
  ],
  noise: [
    "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
    "M16 9a5 5 0 0 1 0 6",
    "M19.364 18.364a9 9 0 0 0 0-12.728",
  ],
};

function Icon({ name }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {ICON_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
      {name === "density" && <circle cx="9" cy="7" r="4" />}
    </svg>
  );
}

function Dots({ value }) {
  const dots = [];
  for (let i = 1; i <= ratingScale.max; i++) {
    dots.push(
      <span
        key={i}
        className={`size-2 rounded-full bg-current ${
          i <= value ? "" : "opacity-10"
        }`}
      />
    );
  }
  return <span className="flex shrink-0 gap-1">{dots}</span>;
}

// Icon, label and 5 dots for each rated category. Categories that are null
// (not rated yet) are skipped, and nothing renders if none are rated.
export default function RatingScale({ ratings }) {
  if (!ratings) return null;

  const rated = Object.keys(ratingScale.categories).filter(
    (key) => Number.isInteger(ratings[key])
  );
  if (rated.length === 0) return null;

  return (
    <ul className="mt-4 flex w-full list-none flex-col gap-1.5 rounded-lg bg-foreground-raised p-4 text-[#f2f2f2]">
      {rated.map((key) => {
        const { label } = ratingScale.categories[key];
        const value = ratings[key];
        return (
          <li key={key}>
            <div
              role="img"
              aria-label={`${label}: ${value} out of ${ratingScale.max}`}
              className="flex items-center justify-between gap-4"
            >
              <span className="flex min-w-0 items-center gap-2">
                <Icon name={key} />
                <span className="truncate text-xs leading-5 font-semibold tracking-[0.02em]">
                  {label}
                </span>
              </span>
              <Dots value={value} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
