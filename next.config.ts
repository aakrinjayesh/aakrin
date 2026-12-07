import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes the whole site to `out/`, served by a Render Static Site.
  // Every page is prerendered and the enquiry form posts from the browser, so no server is needed.
  output: "export",
  // Each page is exported as a folder with an index.html (/services/ → services/index.html).
  // Static hosts serve a folder's index.html without any rewrite rules, so every page works
  // on Render as it is, and unknown addresses fall through to 404.html.
  trailingSlash: true,
  // A static host can't resize images on request; logos are pre-sized in public/clients
  images: { unoptimized: true },
};

export default nextConfig;
