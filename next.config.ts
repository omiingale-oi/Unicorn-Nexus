import type { NextConfig } from "next";
import { locationPages } from "./data/location-pages";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/services/political-branding-reels",
        destination: "/services/ocial-media-management/political-branding-reels",
        permanent: true,
      },
      {
        source: "/services/social-media-management/political-branding-reels",
        destination: "/services/ocial-media-management/political-branding-reels",
        permanent: true,
      },
      ...locationPages.map((page) => ({
        source: `/${page.slug}`,
        destination: `/services/${page.slug}`,
        permanent: true,
      })),
    ];
  },
  async rewrites() {
    return [
      {
        source: "/services/ocial-media-management/political-branding-reels",
        destination: "/services/political-branding-reels",
      },
    ];
  },
};

export default nextConfig;
