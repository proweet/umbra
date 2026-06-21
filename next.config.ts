import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true, // Static export doesn't support default image optimization
    // We handle optimization via pre-build Python upscale script
  },
};

export default nextConfig;
