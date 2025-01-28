import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Enables static export
  images: {
    unoptimized: true, // Disables Image Optimization API for static export
  },
};

export default nextConfig;
