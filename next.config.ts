import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The approved site uses folder URLs (/build/, /tek/wall-panels/)
  trailingSlash: true,
  // Homepage project photos are served by next/image in AVIF or WebP
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
