import type { NextConfig } from "next";

// GITHUB_PAGES=true builds the static client demo. Everything else (local dev, the real host) is a normal Next server.
// The whole store is static-exportable on purpose: the cart lives in localStorage and checkout hands off to WhatsApp.
const isPages = process.env.GITHUB_PAGES === "true";
// Must match the GitHub repo name (AlexIrungu/poisecollections)
const basePath = isPages ? "/poisecollections" : "";

const nextConfig: NextConfig = {
  ...(isPages && {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
