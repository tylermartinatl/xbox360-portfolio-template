"use client";

import { AnimatePresence } from "framer-motion";
import AchievementToast from "@/components/AchievementToast";
import ControllerHint from "@/components/ControllerHint";

interface FooterProps {
  /** Easter egg — pops the achievement toast. */
  onSelect: () => void;
  /** Powers the dashboard back down to the boot screen. */
  onEject: () => void;
  /** Whether the achievement toast is currently shown. */
  showAchievement: boolean;
}

/**
 * Xbox controller legend — directly beneath the dashboard, flush with the
 * grid's left edge. The achievement toast renders inside the legend row so
 * it stays perfectly centered on the Select / Eject line.
 */
export default function Footer({ onSelect, onEject, showAchievement }: FooterProps) {
  const buttonClasses =
    "rounded-sm transition-opacity duration-250 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

  return (
    <footer className="mx-auto w-full max-w-[1040px] px-6 pb-8 pt-5 md:px-10">
      <div className="relative flex flex-wrap items-center gap-x-5 gap-y-3 text-white/85">
        <button type="button" onClick={onSelect} className={buttonClasses}>
          <ControllerHint button="A" label="Select" />
        </button>
        <button type="button" onClick={onEject} className={buttonClasses}>
          <ControllerHint button="Y" label="Eject" />
        </button>

        <AnimatePresence>{showAchievement && <AchievementToast />}</AnimatePresence>
      </div>
    </footer>
  );
}
