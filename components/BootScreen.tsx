"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const WELCOME_SRC = "/sounds/welcome.mp3";

interface BootScreenProps {
  onStart: () => void;
}

/**
 * Xbox-style boot overlay — "Press A to start". Dismissing it (click,
 * Enter, Space, or the A key) counts as the user interaction browsers
 * require before audio may play, so the welcome chime fires reliably
 * every visit.
 */
export default function BootScreen({ onStart }: BootScreenProps) {
  const startedRef = useRef(false);

  const start = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    new Audio(WELCOME_SRC).play().catch(() => {});
    onStart();
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (["a", "enter", " "].includes(event.key.toLowerCase())) {
        event.preventDefault();
        start();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.button
      type="button"
      autoFocus
      onClick={start}
      aria-label="Start"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-5 bg-[#929698] focus:outline-none"
    >
      <span className="flex items-center gap-3 [text-shadow:0_1px_3px_rgba(0,0,0,0.4)] motion-safe:animate-pulse">
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-xbox-green text-lg font-bold text-white shadow"
        >
          A
        </span>
        <span className="text-xl font-medium tracking-wide text-white">Press A to Start</span>
      </span>
    </motion.button>
  );
}
