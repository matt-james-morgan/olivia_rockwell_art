import {
  COLLAGE,
  DRAWINGS,
  ILLUSTRATION,
  OIL_PAINTINGS,
  SCREEN_PRINTS,
  WATERCOLOR_PAINTINGS,
} from "../lib/images";

// path is the page address: lowercase words joined by hyphens, never spaces.
export const SECTIONS = [
  {
    image: WATERCOLOR_PAINTINGS["Nova Scotland - Cows, 2025"],
    label: "Watercolour Paintings",
    path: "/watercolour-paintings",
  },
  {
    image: OIL_PAINTINGS["The University Student’s Longing, 2024"],
    label: "Oil Paintings",
    path: "/oil-paintings",
  },
  {
    image: DRAWINGS["Vacuum Tube, 2024"],
    label: "Drawings",
    path: "/drawings",
  },
  {
    image: COLLAGE["Scores and Paper - Loki, 2025"],
    label: "Collage",
    path: "/collage",
  },
  {
    image: ILLUSTRATION["Hot Dog, 2024"],
    label: "Illustration",
    path: "/illustration",
  },
  {
    image: SCREEN_PRINTS["Mind Composition 1, 2024"],
    label: "Screen Prints",
    path: "/screen-prints",
  },
];
