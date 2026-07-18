export type TileVariant = "green" | "gray" | "dark" | "image";

export type TileArea =
  | "soon"
  | "pins"
  | "resume"
  | "featured"
  | "mis"
  | "wire"
  | "hunger"
  | "maroon"
  | "substack";

export interface Project {
  id: string;
  title: string;
  area: TileArea;
  variant: TileVariant;
  /** Small uppercase line under the title on the featured tile's fallback face. */
  tagline?: string;
  /** Shown in the project modal. Optional for tiles that link out instead. */
  description?: string;
  tags?: string[];
  /** Optional image under /public — tile falls back to its variant color. */
  image?: string;
  /** Optional link — surfaced in the modal, or opened directly if `external`. */
  href?: string;
  /** When true, clicking the tile opens `href` in a new tab instead of the modal. */
  external?: boolean;
  /** Hide the visible label (label still exposed via aria-label). */
  hideLabel?: boolean;
}
