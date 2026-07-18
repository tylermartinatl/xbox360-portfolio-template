"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiUsers } from "react-icons/fi";
import { GiNinjaHead } from "react-icons/gi";

import { siteConfig } from "@/lib/config";

/** Gamerpic — drop your photo at public/avatar.png; falls back to the ninja icon. */
const AVATAR_SRC = "/avatar.png";

const inactiveLinkClasses =
  "text-2xl font-light lowercase tracking-wide text-white/45 transition-colors duration-250 hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:text-[26px]";

interface NavbarProps {
  onAbout: () => void;
  /** Current gamerscore — bumps when the achievement easter egg is unlocked. */
  gamerscore: number;
}

/**
 * Top navigation — home / about / contact with the gamerpic on the right.
 * The nav list is pulled left of the grid edge so "home" overhangs the
 * tile field, as on the 360 dashboard. The overhang engages at 1200px+
 * together with the composition's left shift, so the layout repositions
 * to its safe, container-aligned state well before "home" could approach
 * the viewport edge.
 */
export default function Navbar({ onAbout, gamerscore }: NavbarProps) {
  const [avatarMissing, setAvatarMissing] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mx-auto flex w-full max-w-[1040px] items-center justify-between px-6 pt-10 md:px-10 md:pt-12"
    >
      <nav aria-label="Primary">
        <ul className="flex items-baseline gap-6 md:gap-8 min-[1200px]:-ml-9">
          <li>
            <Link
              href="/"
              aria-current="page"
              className="text-2xl font-medium lowercase tracking-wide text-white transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:text-[26px]"
            >
              home
            </Link>
          </li>
          <li>
            <button type="button" onClick={onAbout} aria-haspopup="dialog" className={inactiveLinkClasses}>
              about
            </button>
          </li>
          <li>
            <a href={`mailto:${siteConfig.email}`} className={inactiveLinkClasses}>
              contact
            </a>
          </li>
        </ul>
      </nav>

      <div className="flex items-center gap-3">
        <div className="flex h-10 flex-col items-end justify-between [text-shadow:0_1px_3px_rgba(0,0,0,0.3)] md:h-11">
          <span className="text-sm font-medium leading-none text-white md:text-base">
            {siteConfig.name}
          </span>
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.connections} LinkedIn connections (opens in new tab)`}
              className="flex items-center gap-1.5 text-sm font-medium leading-none text-white transition-opacity duration-250 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:text-base"
            >
              <FiUsers size={15} aria-hidden="true" />
              <span>{siteConfig.connections}</span>
            </a>
            <span
              aria-label={`Gamerscore ${gamerscore}`}
              className="flex items-center gap-1.5 text-sm font-medium leading-none text-white md:text-base"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[10px] font-bold leading-none text-neutral-800"
              >
                G
              </span>
              <span>{gamerscore}</span>
            </span>
          </div>
        </div>
        <div
          className="relative grid h-10 w-10 place-items-center overflow-hidden bg-neutral-200 text-neutral-700 shadow-tile md:h-11 md:w-11"
          role="img"
          aria-label="Gamerpic avatar"
        >
          {avatarMissing ? (
            <GiNinjaHead size={22} aria-hidden="true" />
          ) : (
            <Image
              src={AVATAR_SRC}
              alt=""
              fill
              sizes="44px"
              className="object-cover"
              onError={() => setAvatarMissing(true)}
            />
          )}
        </div>
      </div>
    </motion.header>
  );
}
