"use client";

import Image from "next/image";
import Tile from "@/components/Tile";
import type { Project } from "@/lib/types";

interface FeaturedTileProps {
  project: Project;
  onSelect: (project: Project) => void;
}

/**
 * The center featured tile — largest visual space on the dashboard.
 * Renders the project image (object-cover, no distortion) when one is
 * set in data/projects.ts; otherwise falls back to a wordmark treatment
 * built from the project's title and tagline.
 */
export default function FeaturedTile({ project, onSelect }: FeaturedTileProps) {
  return (
    <Tile
      title={project.title}
      area={project.area}
      variant={project.variant}
      onSelect={() => onSelect(project)}
      label={project.title}
      external={project.external}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 540px, 100vw"
          className="scale-[1.02] object-cover"
        />
      ) : (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-8 pb-8">
          <span className="logo-r text-3xl font-black tracking-wide md:text-4xl">
            {project.title}
          </span>
          {project.tagline && (
            <span className="text-center text-[9px] font-semibold uppercase tracking-[0.35em] text-white md:text-[11px]">
              {project.tagline}
            </span>
          )}
        </span>
      )}
    </Tile>
  );
}
