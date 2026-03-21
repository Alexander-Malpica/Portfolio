import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
