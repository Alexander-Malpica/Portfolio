import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    scrollRestoration: true,
  },
  images: {
    localPatterns: [
      {
        pathname: "/projects/**",
        search: "",
      },
      {
        pathname: "/logos/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
