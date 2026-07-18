"use client";

import { useEffect } from "react";

const SELECT_SRC = "/sounds/select-a.mp3";
const MUSIC_SRC = "/sounds/dashboard-music.mp3";

/** Background music sits well under the UI sounds. */
const MUSIC_VOLUME = 0.15;

/** Let the welcome chime land before the music fades in underneath. */
const MUSIC_DELAY_MS = 1500;

/** Fade duration (seconds) at the start and end of each loop pass. */
const FADE_S = 2.5;

/**
 * Dashboard audio, mounted only after the boot screen is dismissed:
 * the select blip on every click, and the dashboard music underneath.
 *
 * The music loops manually — fading in at the start of each pass and out
 * at the end — so the loop point is a clean silence-to-silence handoff
 * instead of an abrupt cut. On unmount (eject back to the boot screen)
 * the music fades out over a second rather than cutting off.
 */
export default function SoundEffects() {
  useEffect(() => {
    const select = new Audio(SELECT_SRC);

    const music = new Audio(MUSIC_SRC);
    music.volume = 0;

    const applyFade = () => {
      const duration = music.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      const elapsed = music.currentTime;
      const remaining = duration - elapsed;
      let volume = MUSIC_VOLUME;
      if (elapsed < FADE_S) volume = MUSIC_VOLUME * (elapsed / FADE_S);
      else if (remaining < FADE_S) volume = MUSIC_VOLUME * (remaining / FADE_S);
      music.volume = Math.min(MUSIC_VOLUME, Math.max(0, volume));
    };

    const onEnded = () => {
      music.currentTime = 0;
      music.play().catch(() => {});
    };
    music.addEventListener("ended", onEnded);

    let fadeTimer: number | undefined;
    const musicTimer = window.setTimeout(() => {
      music.play().catch(() => {});
      fadeTimer = window.setInterval(applyFade, 100);
    }, MUSIC_DELAY_MS);

    const onClick = () => {
      select.currentTime = 0;
      select.play().catch(() => {});
    };

    document.addEventListener("click", onClick);
    return () => {
      window.clearTimeout(musicTimer);
      if (fadeTimer !== undefined) window.clearInterval(fadeTimer);
      music.removeEventListener("ended", onEnded);
      document.removeEventListener("click", onClick);

      if (music.paused) return;
      const fadeOut = window.setInterval(() => {
        music.volume = Math.max(0, music.volume - MUSIC_VOLUME / 10);
        if (music.volume <= 0.001) {
          music.pause();
          window.clearInterval(fadeOut);
        }
      }, 100);
    };
  }, []);

  return null;
}
