"use client";

import { motion } from "framer-motion";

const ACHIEVEMENT_TITLE = "Achievement Unlocked";
const ACHIEVEMENT_DETAIL = "100G — You found the easter egg";

/**
 * Achievement popup — anchored to the footer's controller legend row
 * (rendered inside it, absolutely positioned), so it is always perfectly
 * vertically centered on the Select / Eject line regardless of viewport
 * size. Drawn in CSS so the template works without any image assets;
 * swap in your own artwork here if you have some.
 */
export default function AchievementToast() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
        role="status"
        aria-live="polite"
        className="flex items-center gap-3 rounded-full bg-neutral-900/95 py-2 pl-2 pr-6 shadow-tile-hover"
      >
        <span
          aria-hidden="true"
          className="grid h-9 w-9 place-items-center rounded-full bg-xbox-green text-sm font-bold text-white"
        >
          G
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-medium leading-tight text-white">
            {ACHIEVEMENT_TITLE}
          </span>
          <span className="text-xs leading-tight text-white/60">{ACHIEVEMENT_DETAIL}</span>
        </span>
      </motion.div>
    </div>
  );
}
