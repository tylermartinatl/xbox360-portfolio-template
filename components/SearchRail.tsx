"use client";

import { FiSearch } from "react-icons/fi";

/**
 * Search tile anchored flush to the left viewport edge, vertically aligned
 * with the dashboard. Rendered outside any transformed ancestor so its
 * fixed positioning stays true to the viewport. Visibility (fade-out before
 * it can collide with tiles) is handled by .search-rail in globals.css.
 */
export default function SearchRail() {
  const focusFirstTile = () => {
    document.querySelector<HTMLElement>(".dashboard-grid button")?.focus();
  };

  return (
    <button
      type="button"
      onClick={focusFirstTile}
      aria-label="Jump to projects"
      className="search-rail fixed left-0 top-[46%] z-20 flex h-14 w-14 items-center justify-center bg-neutral-800/95 text-white shadow-tile hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <FiSearch size={22} aria-hidden="true" />
    </button>
  );
}
