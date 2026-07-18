"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import BootScreen from "@/components/BootScreen";
import DashboardGrid from "@/components/DashboardGrid";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectModal from "@/components/ProjectModal";
import SearchRail from "@/components/SearchRail";
import SoundEffects from "@/components/SoundEffects";
import { siteConfig } from "@/lib/config";
import type { Project } from "@/lib/types";

/** "About" reuses the project modal so the dashboard stays the only layout. */
const ABOUT: Project = {
  id: "about",
  title: siteConfig.about.title,
  area: "soon",
  variant: "gray",
  description: siteConfig.about.description,
  tags: siteConfig.about.tags,
};

const ACHIEVEMENT_SOUND_SRC = "/sounds/achievement-unlocked.mp3";
const ACHIEVEMENT_DURATION_MS = 5000;
const ACHIEVEMENT_STORAGE_KEY = "achievement-unlocked";

export default function Dashboard() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [booted, setBooted] = useState(false);
  const [achievementVisible, setAchievementVisible] = useState(false);
  const [gamerscore, setGamerscore] = useState(siteConfig.baseGamerscore);
  const achievementTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(achievementTimer.current), []);

  /* Returning visitors who already unlocked the achievement keep their score. */
  useEffect(() => {
    if (localStorage.getItem(ACHIEVEMENT_STORAGE_KEY) === "1") {
      setGamerscore(siteConfig.unlockedGamerscore);
    }
  }, []);

  const handleSelect = (project: Project) => {
    if (project.external && project.href) {
      window.open(project.href, "_blank", "noopener,noreferrer");
      return;
    }
    setActiveProject(project);
  };

  /** Easter egg — the footer's Select button unlocks an achievement. */
  const triggerAchievement = () => {
    new Audio(ACHIEVEMENT_SOUND_SRC).play().catch(() => {});
    setGamerscore(siteConfig.unlockedGamerscore);
    localStorage.setItem(ACHIEVEMENT_STORAGE_KEY, "1");
    setAchievementVisible(true);
    window.clearTimeout(achievementTimer.current);
    achievementTimer.current = window.setTimeout(
      () => setAchievementVisible(false),
      ACHIEVEMENT_DURATION_MS,
    );
  };

  /** Eject powers the dashboard back down to the boot screen. */
  const handleEject = () => {
    setActiveProject(null);
    setAchievementVisible(false);
    setBooted(false);
  };

  /* Controller keys — A unlocks the achievement, Y ejects to the boot screen. */
  useEffect(() => {
    if (!booted) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key === "a") triggerAchievement();
      else if (key === "y") handleEject();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [booted]);

  return (
    <div className="flex min-h-screen flex-col font-metro text-white">
      {/*
        The wrapper shifts the whole composition slightly left of center on
        large screens, leaving extra negative space on the right — the
        dashboard feels like it continues beyond the visible screen. The
        shift only applies from 1200px up, repositioning back to the
        centered layout early — well before the shift plus the nav overhang
        could crowd "home" against the viewport edge. The search rail stays
        outside so its viewport-fixed position is unaffected.
      */}
      <div className="flex flex-1 flex-col min-[1200px]:-translate-x-8">
        {/* Everything mounts after boot so the entrance animations play on reveal. */}
        {booted && (
          <>
            <Navbar onAbout={() => setActiveProject(ABOUT)} gamerscore={gamerscore} />

            <main className="mx-auto w-full max-w-[1040px] px-6 pt-8 md:px-10 lg:pt-10">
              <h1 className="sr-only">{siteConfig.title}</h1>
              <DashboardGrid onSelect={handleSelect} />
            </main>

            <Footer
              onSelect={triggerAchievement}
              onEject={handleEject}
              showAchievement={achievementVisible}
            />
          </>
        )}
      </div>

      <SearchRail />
      {booted && <SoundEffects />}

      <AnimatePresence>
        {!booted && <BootScreen onStart={() => setBooted(true)} />}
      </AnimatePresence>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
