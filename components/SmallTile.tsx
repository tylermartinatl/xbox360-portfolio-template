"use client";

import Image from "next/image";
import Tile from "@/components/Tile";
import type { Project } from "@/lib/types";

interface SmallTileProps {
  project: Project;
  onSelect: (project: Project) => void;
}

/** Small launcher tile — image, brand, or flat-color surface with the standard label strip. */
export default function SmallTile({ project, onSelect }: SmallTileProps) {
  const { title, area, variant, image, hideLabel, external } = project;

  return (
    <Tile
      title={title}
      area={area}
      variant={variant}
      onSelect={() => onSelect(project)}
      label={hideLabel ? undefined : title}
      external={external}
    >
      {image && (
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
          className="scale-[1.02] object-cover"
        />
      )}
    </Tile>
  );
}
