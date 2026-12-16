import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { PAGE_META, SITE_URL } from "./lib/pageMeta";

export const siteUrl = SITE_URL;
export const pages = Object.entries(PAGE_META).map(([path, meta]) => ({ path, ...meta }));

/** The page's HTML. Used at build time only, by scripts/prerender.mjs. */
export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={encodeURI(path)}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
