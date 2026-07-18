import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "xbox-green": "#159515",
        "xbox-green-bright": "#1cb21c",
        "tile-gray": "#d2d3d4",
        "tile-dark": "#0a0a0a",
        "dash-top": "#8f9496",
        "dash-bottom": "#b7babc",
        "metro-gold": "#f5b301",
      },
      fontFamily: {
        metro: [
          '"Segoe UI"',
          '"Segoe UI Variable Display"',
          "system-ui",
          "-apple-system",
          '"Helvetica Neue"',
          "sans-serif",
        ],
      },
      boxShadow: {
        tile: "0 1px 3px rgba(0, 0, 0, 0.18)",
        "tile-hover": "0 6px 14px rgba(0, 0, 0, 0.28)",
      },
      borderRadius: {
        tile: "6px",
      },
      transitionDuration: {
        "250": "250ms",
      },
    },
  },
  plugins: [],
};

export default config;
