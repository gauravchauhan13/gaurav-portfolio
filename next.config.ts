import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  experimental: { inlineCss: true },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [256, 320, 384, 480, 512, 640, 768, 880, 1080, 1302, 1600, 1920],
    imageSizes: [32, 48, 64, 96, 128, 192],
  },
};

export default config;
