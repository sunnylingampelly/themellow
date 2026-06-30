import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  images: {
    unoptimized: process.env.NODE_ENV === "development",
  },
};

export default nextConfig;
