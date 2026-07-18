"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { TileArea, TileVariant } from "@/lib/types";

const variantClasses: Record<TileVariant, string> = {
  green: "bg-xbox-green",
  gray: "bg-tile-gray",
  dark: "bg-tile-dark",
  image: "bg-neutral-700",
};

const tileVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
} as const;

const HOVER_SOUND_SRC = "/sounds/select-b.mp3";

/** Shared across all tiles — one element, rewound on each hover. */
let hoverSound: HTMLAudioElement | null = null;

const playHoverSound = () => {
  if (typeof window === "undefined") return;
  hoverSound ??= new Audio(HOVER_SOUND_SRC);
  hoverSound.currentTime = 0;
  hoverSound.play().catch(() => {});
};

/** Centered scale only — restrained, no directional movement. */
const hoverState = { scale: 1.035 };

/** Ease-out cubic — fast start, gentle settle. */
const hoverTransition = { duration: 0.22, ease: [0.22, 0.61, 0.36, 1] as const };

interface TileProps {
  title: string;
  area: TileArea;
  variant: TileVariant;
  onSelect: () => void;
  children: ReactNode;
  /** Standardized bottom label strip — identical treatment on every tile. */
  label?: string;
  /** Tile opens an external link instead of the project modal. */
  external?: boolean;
}

/**
 * Base dashboard tile.
 *
 * Hover is exclusive and subtle, like moving between tiles on the Xbox
 * dashboard: the tile under the cursor scales 1.035 from its own center
 * (transform-origin defaults to center center) over 220ms ease-out cubic,
 * with a slightly stronger shadow and brighter border. It raises to
 * z-index 20 so it expands over neighbors, which never move or reflow.
 * `whileFocus` keeps the enlarged state for keyboard users (focus-visible),
 * acting as the dashboard's selection cursor.
 */
export default function Tile({ title, area, variant, onSelect, children, label, external }: TileProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-label={external ? `${title} (opens in new tab)` : title}
      aria-haspopup={external ? undefined : "dialog"}
      variants={tileVariants}
      whileHover={hoverState}
      whileFocus={hoverState}
      onHoverStart={playHoverSound}
      onFocus={playHoverSound}
      transition={hoverTransition}
      className={`group relative z-[1] cursor-pointer overflow-hidden text-left shadow-tile transition-shadow duration-[220ms] ease-out hover:z-20 hover:shadow-tile-hover hover:ring-1 hover:ring-white/40 focus-visible:z-20 focus-visible:shadow-tile-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white area-${area} ${variantClasses[variant]}`}
    >
      {children}
      {label && (
        <span className="absolute inset-x-0 bottom-0 z-[1] flex h-8 items-center bg-black/55 px-2.5 text-sm font-medium text-white">
          {label}
        </span>
      )}
      <span className="tile-shine" aria-hidden="true" />
    </motion.button>
  );
}
