import React from "react";
import locations from "../data/locations.json";
import LocationCard from "./LocationCard";
import Logo from "./Logo";
import ViewToggle from "./ViewToggle";

export default function Sidebar({ onSelectShop, view, onViewChange, scrollTarget }) {
  const shops = (locations && locations.coffeeShops) || [];
  const showingMap = view === "map";
  const scrollerRef = React.useRef(null);
  const headerRef = React.useRef(null);

  // Scroll the target's card up to sit just below the sticky header.
  React.useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scrollTarget || !scroller) return;
    const card = scroller.querySelector(
      `[data-shop-id="${CSS.escape(String(scrollTarget.shop.id))}"]`,
    );
    if (!card) return;
    const offset =
      card.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top -
      headerRef.current.offsetHeight;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollBy({ top: offset, behavior: reduceMotion ? "auto" : "smooth" });
  }, [scrollTarget]);

  return (
    <aside
      id="sidebar"
      className={`relative flex w-1/4 min-h-0 shrink-0 flex-col overflow-hidden bg-[#1d1d1d] mobile:w-full ${
        showingMap ? "" : "mobile:flex-1"
      }`}
    >
      <div ref={scrollerRef} className="flex min-h-0 flex-1 flex-col overflow-y-auto no-scrollbar">
        {/* Solid behind the content, then fades out over the last 32px so cards appear to slide up underneath. */}
        <div ref={headerRef} className="sticky top-0 z-10 shrink-0 bg-[linear-gradient(to_bottom,#1d1d1d_calc(100%-32px),#1d1d1d00)] px-8 pb-4">
          <header className="flex flex-col items-center justify-center pt-8">
            <Logo />
            <p className="w-max text-xs leading-4 tracking-[0.02em]">
              find your flow state.
            </p>
          </header>

          <div className="flex w-full items-center justify-between pb-4 mobile:pt-4">
            
            <ViewToggle view={view} onChange={onViewChange} />
          </div>
        </div>

        {/* The bottom padding lets the last card scroll clear of the fade below. */}
        <div
          className={`flex w-full flex-col gap-2 px-8 pb-39.5 ${showingMap ? "mobile:hidden" : ""}`}
        >
        <div className="text-xs leading-4 tracking-[0.02em] text-[#969ca4]">Showing {shops.length} locations</div>
          {shops.map((shop) => (
            <LocationCard
              key={shop.id}
              shop={shop}
              onSelect={() => onSelectShop && onSelectShop(shop)}
            />
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[158px] bg-[linear-gradient(to_bottom,#1d1d1d00,#1d1d1d)] ${
          showingMap ? "mobile:hidden" : ""
        }`}
      />
    </aside>
  );
}
