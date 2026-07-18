"use client";

import { motion } from "framer-motion";
import FeaturedTile from "@/components/FeaturedTile";
import SmallTile from "@/components/SmallTile";
import { featuredProject, projects } from "@/data/projects";
import type { Project } from "@/lib/types";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
} as const;

interface DashboardGridProps {
  onSelect: (project: Project) => void;
}

/** The Metro dashboard — featured tile center, small tiles surrounding. */
export default function DashboardGrid({ onSelect }: DashboardGridProps) {
  const [firstProject, ...restProjects] = projects;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="dashboard-grid"
    >
      <SmallTile project={firstProject} onSelect={onSelect} />
      <FeaturedTile project={featuredProject} onSelect={onSelect} />
      {restProjects.map((project) => (
        <SmallTile key={project.id} project={project} onSelect={onSelect} />
      ))}
    </motion.div>
  );
}
