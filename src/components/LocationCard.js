import React, { useState } from "react";
import { isOpenNow, openDays, todaysHours } from "../utils/hours";
import { splitAddress } from "../utils/address";
import RatingScale from "./RatingScale";

export default function LocationCard({ shop, onSelect }) {
  const open = isOpenNow(shop.openingHours);
  const days = openDays(shop.openingHours);
  const [street, cityStateZip] = splitAddress(shop.address);
  const [photoFailed, setPhotoFailed] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect();
    }
  };

  return (
    <div
      data-shop-id={shop.id}
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      className="relative isolate -mx-3 flex cursor-pointer flex-col gap-4 rounded-[20px] p-3 outline-none transition-transform duration-150 ease-out active:scale-[0.98] motion-reduce:active:scale-100 before:absolute before:inset-0 before:-z-10 before:rounded-[20px] before:bg-card-hover before:opacity-0 before:shadow-[0_8px_24px_-8px_rgb(0_0_0/0.6)] before:transition-opacity before:duration-150 before:ease-[ease] hover:before:opacity-100 focus-visible:before:opacity-100"
    >
      <div className="h-43 w-full overflow-hidden rounded-tl-lg rounded-tr-lg bg-neutral-800">
        {shop.photoURL && !photoFailed ? (
          <img
            src={shop.photoURL}
            alt={shop.name}
            onError={() => setPhotoFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-neutral-700 to-neutral-900 text-3xl font-semibold text-neutral-600">
            {shop.name.charAt(0)}
          </div>
        )}
      </div>

      <div className="relative">
        <div
          className={`absolute top-0 right-0 flex items-center gap-1.5 text-xs font-semibold ${
            open ? "text-[#e9eaec]" : "text-status-closed"
          }`}
        >
          <span
            aria-hidden="true"
            className={`size-[7px] rounded-full ${
              open ? "bg-status-open" : "bg-status-closed"
            }`}
          />
          {open ? "Open" : "Closed"}
        </div>
        <h3 className="text-xs font-semibold tracking-tight text-[#e9eaec]">
          {shop.name}
        </h3>
        <address className="text-xs leading-relaxed tracking-wide text-[#969ca4]">
          {days && (
            <>
              Open {days}
              <br />
            </>
          )}
          {todaysHours(shop.openingHours)}
          <br />
          {street}
          <br />
          {cityStateZip}
          <br />
          {shop.phone}
          <br />
          <a
            href={shop.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="group mt-2 inline-flex items-center gap-1 text-xs transition-opacity hover:opacity-90 active:opacity-70"
          >
            Directions
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 -translate-x-0.5 translate-y-0.5 opacity-0 transition-[opacity,translate] duration-150 ease-out group-hover:translate-0 group-hover:opacity-100 group-focus-visible:translate-0 group-focus-visible:opacity-100 motion-reduce:translate-0"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </a>
        </address>

        <RatingScale ratings={shop.ratings} />
      </div>
    </div>
  );
}
