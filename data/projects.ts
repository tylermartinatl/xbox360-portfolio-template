import type { Project } from "@/lib/types";

/**
 * ─── Dashboard tiles ────────────────────────────────────────────────
 * Each tile is placed by `area` (see .dashboard-grid in app/globals.css):
 *
 *   Desktop layout:      soon | featured featured | mis
 *                        pins | featured featured | wire
 *                      resume | hunger   maroon   | substack
 *
 * Two kinds of tile:
 *   - Modal tile: give it `description` + `tags`; clicking opens a modal.
 *   - Link tile:  give it `href` + `external: true`; clicking opens the
 *     link in a new tab.
 *
 * Optional per tile:
 *   - `image`: a file in public/projects/ (e.g. "/projects/one.jpg"),
 *     cropped to fill the tile. Without one the tile shows its variant color.
 *   - `variant`: "green" | "gray" | "dark" | "image" — the tile color
 *     (and the fallback when an image is missing).
 */
export const featuredProject: Project = {
  id: "featured",
  title: "Featured Project",
  area: "featured",
  variant: "dark",
  tagline: "Your flagship work, front and center",
  // image: "/projects/featured.jpg",
  href: "https://example.com",
  external: true,
};

export const projects: Project[] = [
  {
    id: "project-one",
    title: "Project One",
    area: "soon",
    variant: "gray",
    description:
      "Describe this project — what it is, what you built, and what makes it interesting.",
    tags: ["Design", "Web"],
  },
  {
    id: "linkedin",
    title: "My LinkedIn",
    area: "pins",
    variant: "green",
    href: "https://www.linkedin.com/in/your-profile/",
    external: true,
  },
  {
    id: "resume",
    title: "Résumé",
    area: "resume",
    variant: "green",
    // Tip: serve a Google Doc as an always-current PDF:
    // https://docs.google.com/document/d/YOUR_DOC_ID/export?format=pdf
    href: "https://example.com/resume.pdf",
    external: true,
  },
  {
    id: "blog",
    title: "My Blog",
    area: "mis",
    variant: "dark",
    href: "https://example.com/blog",
    external: true,
  },
  {
    id: "project-two",
    title: "Project Two",
    area: "wire",
    variant: "gray",
    description: "Another project slot — swap in your own work.",
    tags: ["Concept"],
  },
  {
    id: "project-three",
    title: "Project Three",
    area: "hunger",
    variant: "gray",
    description: "Another project slot — swap in your own work.",
    tags: ["Concept"],
  },
  {
    id: "github",
    title: "My GitHub",
    area: "maroon",
    variant: "gray",
    href: "https://github.com/your-username",
    external: true,
  },
  {
    id: "project-four",
    title: "Project Four",
    area: "substack",
    variant: "dark",
    description: "Another project slot — swap in your own work.",
    tags: ["Concept"],
  },
];
