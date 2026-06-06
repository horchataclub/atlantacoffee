import React from "react";
import locations from "./data/locations.json";

const DAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

// Convert a "7:00 AM" style string to minutes since midnight.
function parseTime(value) {
  if (!value) return null;
  const match = value.trim().match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return null;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const meridiem = match[3].toUpperCase();
  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

function isOpenNow(openingHours) {
  const now = new Date();
  const today = openingHours && openingHours[DAYS[now.getDay()]];
  if (!today) return false;
  const [open, close] = today.split("-").map((part) => parseTime(part));
  if (open == null || close == null) return false;
  const current = now.getHours() * 60 + now.getMinutes();
  return current >= open && current < close;
}

function todaysHours(openingHours) {
  const now = new Date();
  return (
    (openingHours && openingHours[DAYS[now.getDay()]]) || "Hours unavailable"
  );
}

// "38 N. Avondale Rd, Avondale Estates, GA 30002" -> ["38 N. Avondale Rd", "Avondale Estates, GA 30002"]
function splitAddress(address) {
  if (!address) return ["", ""];
  const idx = address.indexOf(",");
  if (idx === -1) return [address, ""];
  return [address.slice(0, idx).trim(), address.slice(idx + 1).trim()];
}

function LocationCard({ shop, onSelect }) {
  const open = isOpenNow(shop.openingHours);
  const [street, cityStateZip] = splitAddress(shop.address);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      className="flex cursor-pointer flex-col gap-4 rounded-lg transition-opacity hover:opacity-90"
    >
      <div className="h-[172px] w-full overflow-hidden rounded-lg bg-neutral-800">
        {shop.photoURL ? (
          <img
            src={shop.photoURL}
            alt={shop.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-neutral-700 to-neutral-900 text-3xl font-semibold text-neutral-600">
            {shop.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="flex w-full items-center justify-between">
        <h3 className="text-base font-semibold tracking-tight text-[#e9eaec] text-xs">
          {shop.name}
        </h3>
        <span className="rounded-lg border border-[#4b5258] px-2 py-1.5 text-xs font-medium text-[#969ca4]">
          {open ? "Open" : "Closed"}
        </span>
      </div>

      <address className="text-xs leading-relaxed tracking-wide text-[#969ca4]">
        {todaysHours(shop.openingHours)}
        <br />
        {street}
        <br />
        {cityStateZip}
        <br />
        {shop.phone}
      </address>
      <a
        href={shop.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="flex w-full flex-col gap-4 overflow-hidden rounded-t-lg transition-opacity hover:opacity-90 text-xs"
      >
        Directions
      </a>
    </div>
  );
}

export default function Sidebar({ onSelectShop }) {
  const shops = (locations && locations.coffeeShops) || [];

  return (
    <aside
      id="sidebar"
      className="flex w-1/4 mobile:w-full max-h-screen shrink-0 flex-col overflow-y-auto bg-[#1d1d1d] p-8"
    >
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold italic tracking-tight text-neutral-300">
          atlanta<span className="text-brick-red">coffee</span>
        </h1>
        <p className="text-xs text-[#808080]">uncover your flow state</p>
      </header>

      <div className="flex w-full items-center justify-between py-10">
        <div>Showing {shops.length} locations</div>
        <span className="text-xs font-medium text-white">Near me</span>
      </div>

      <div className="flex w-full flex-col gap-8">
        {shops.map((shop) => (
          <LocationCard
            key={shop.id}
            shop={shop}
            onSelect={() => onSelectShop && onSelectShop(shop)}
          />
        ))}
      </div>
    </aside>
  );
}
