"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ControllerHint from "@/components/ControllerHint";
import type { Project } from "@/lib/types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

/** Detail overlay for a selected tile — dark Metro panel with controller-style actions. */
export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg border border-white/20 bg-neutral-900 p-8 text-white shadow-tile-hover"
          >
            <h2 id="project-modal-title" className="text-2xl font-semibold">
              {project.title}
            </h2>

            {project.description && (
              <p className="mt-4 text-base leading-relaxed text-white/80">
                {project.description}
              </p>
            )}

            {project.tags && project.tags.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-sm bg-white/10 px-2.5 py-1 text-xs font-medium uppercase tracking-wider text-white/70"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex items-center gap-6">
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm transition-opacity duration-250 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ControllerHint button="A" label="Visit" />
                </a>
              )}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="rounded-sm transition-opacity duration-250 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ControllerHint button="Y" label="Close" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
