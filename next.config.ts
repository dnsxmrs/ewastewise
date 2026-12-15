import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Enables unauthorized() / forbidden() and the 401/403 pages.
    authInterrupts: true,
  },
};

export default nextConfig;
