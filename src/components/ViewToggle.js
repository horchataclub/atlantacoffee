import React from "react";

const VIEW_OPTIONS = [
  { value: "list", label: "List" },
  { value: "map", label: "Map" },
];

export default function ViewToggle({ view, onChange }) {
  return (
    <div
      role="group"
      aria-label="View"
      className="hidden rounded-[10px] bg-[#222222] p-1 mobile:flex mobile:w-full"
    >
      {VIEW_OPTIONS.map((option) => {
        const selected = option.value === view;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={`flex-1 rounded-lg px-4 py-2 text-xs font-semibold leading-4 tracking-[0.02em] outline-none transition-colors duration-150 ease-out focus-visible:ring-2 focus-visible:ring-neutral-03/60 ${
              selected
                ? "bg-[#f2f2f2] text-[#1d1d1d] hover:bg-white active:bg-[#d4d4d4]"
                : "bg-transparent text-[#f2f2f2] hover:bg-white/8 active:bg-white/16"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
