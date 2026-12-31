import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16.3 DevTools throws setPointerCapture while dragging the N badge.
  // Harmless in production; hide the indicator until a patched Next.js version.
  devIndicators: false,
};

export default nextConfig;
