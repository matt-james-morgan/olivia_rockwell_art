export const SITE_URL = "https://www.orockwell-fineart.com";

/** Title and description per page, keyed by its path. Every page listed here is prerendered. */
export const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Olivia Rockwell | Fine Artist — Painting, Drawing & Portraiture",
    description:
      "Olivia Rockwell is a Canadian visual artist from Yellowknife, NWT, studying at NSCAD University. Browse her watercolours, oil paintings, drawings, collage, illustration and screen prints.",
  },
  "/collage": {
    title: "Collage | Olivia Rockwell Fine Art",
    description: "Collage works by Canadian artist Olivia Rockwell.",
  },
  "/drawings": {
    title: "Drawings | Olivia Rockwell Fine Art",
    description: "Drawings and portrait studies by Canadian artist Olivia Rockwell.",
  },
  "/illustration": {
    title: "Illustration | Olivia Rockwell Fine Art",
    description: "Illustration work by Canadian artist Olivia Rockwell.",
  },
  "/oil-paintings": {
    title: "Oil Paintings | Olivia Rockwell Fine Art",
    description: "Oil paintings and portraiture by Canadian artist Olivia Rockwell.",
  },
  "/screen-prints": {
    title: "Screen Prints | Olivia Rockwell Fine Art",
    description: "Screen prints by Canadian artist Olivia Rockwell.",
  },
  "/watercolour-paintings": {
    title: "Watercolour Paintings | Olivia Rockwell Fine Art",
    description: "Watercolour paintings by Canadian artist Olivia Rockwell, including landscapes from Nova Scotia, Scotland and England.",
  },
  "/about": {
    title: "About | Olivia Rockwell Fine Art",
    description:
      "About Olivia Rockwell, a visual artist from Yellowknife, NWT studying at NSCAD University in Halifax, whose practice centres on portraiture.",
  },
};

/** "Oil Paintings" → "oil-paintings". */
const slug = (text: string) => text.trim().toLowerCase().replace(/[\s_]+/g, "-");

/** The address of a gallery, from its menu label. */
export const galleryPath = (label: string) => `/${slug(label)}`;

/**
 * Addresses used to have spaces and capitals ("/Oil%20Paintings"). Returns the page's current address
 * if this is an old one, or null. vercel.json redirects these too; this covers any spelling it misses.
 */
export const currentPath = (pathname: string) => {
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null; // not a valid address
  }
  const path = `/${slug(decoded.replace(/^\/+|\/+$/g, ""))}`;
  return path !== pathname && path !== "/" && path in PAGE_META ? path : null;
};
