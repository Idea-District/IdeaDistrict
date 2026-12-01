import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hidden so screenshots and demos stay clean; compile and runtime errors still surface.
  devIndicators: false,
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
