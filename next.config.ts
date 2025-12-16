import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "quickdraw.withgoogle.com",
      },
      {
        protocol: "https",
        hostname: "indiegamesplus.com",
      },
      {
        protocol: "https",
        hostname: "www.cnet.com",
      },
      {
        protocol: "https",
        hostname: "miro.medium.com",
      },
      {
        protocol: "https",
        hostname: "cdn.dribbble.com",
      },
      {
        protocol: "https",
        hostname: "userupload.dribbble.com", // for userupload subdomain
      },
      {
        protocol: "https",
        hostname: "mir-s3-cdn-cf.behance.net",
      },
      {
        protocol: "https",
        hostname: "images.squarespace-cdn.com",
      },
      {
        protocol: "https",
        hostname: "checkredi.com",
      },
      {
        protocol: "https",
        hostname: "i0.wp.com",
      },
      {
        protocol: "https",
        hostname: "d2y9d0ry7vx6k5.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "lookaside.instagram.com",
      },
      {
        protocol: "https",
        hostname: "swag-prod.s3.us-east-2.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "www.moo.com",
      },
      {
        protocol: "https",
        hostname: "designshack.net",
      },
      // Add any more if new images appear
    ],
  },
};

export default nextConfig;
