import type { NextConfig } from "next";

// Images uploaded in the Django admin are served from its /media/ folder.
const cmsOrigins = [process.env.API_URL, process.env.NEXT_PUBLIC_API_URL, "http://127.0.0.1:8000"]
  .filter((u): u is string => Boolean(u))
  .map((u) => new URL(u));
const isLocalCms = cmsOrigins.some((u) => ["localhost", "127.0.0.1"].includes(u.hostname));

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: cmsOrigins.map((u) => ({
      protocol: u.protocol.replace(":", "") as "http" | "https",
      hostname: u.hostname,
      port: u.port,
      pathname: "/media/**",
    })),
    // Only during local development, when the admin runs on this machine.
    dangerouslyAllowLocalIP: isLocalCms && process.env.NODE_ENV !== "production",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
