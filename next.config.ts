import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/products/petroos",
        destination: "/products/petroa/",
        permanent: true,
      },
      {
        source: "/terms-of-use",
        destination: "/terms/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
