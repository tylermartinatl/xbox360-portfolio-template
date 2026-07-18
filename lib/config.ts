/**
 * ─── Site configuration ─────────────────────────────────────────────
 * Everything personal lives here. Edit this file and data/projects.ts
 * and the dashboard is yours.
 */
export const siteConfig = {
  /** Shown in the browser tab and used for SEO. */
  title: "Your Name — Portfolio",
  description:
    "Portfolio of Your Name — a Metro dashboard-inspired collection of work.",

  /** The gamertag next to the avatar in the top right. */
  name: "Your Name",

  /** The "contact" nav item opens this address. */
  email: "you@example.com",

  /**
   * The friends counter under your name links here. LinkedIn has no
   * public API for connection counts, so update the number by hand.
   */
  linkedinUrl: "https://www.linkedin.com/in/your-profile/",
  connections: "500+",

  /** Gamerscore shown in the header; it jumps when the easter egg fires. */
  baseGamerscore: 125,
  unlockedGamerscore: 225,

  /** Content of the "about" modal opened from the nav. */
  about: {
    title: "About Me",
    description:
      "Introduce yourself here — who you are, what you build, and why this site looks like an Xbox 360 dashboard.",
    tags: ["Design", "Development", "Your City"],
  },
};
