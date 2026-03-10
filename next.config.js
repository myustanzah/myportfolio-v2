import { withContentlayer } from "next-contentlayer2";
import "./env.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "randomuser.me",
      },
    ],
  },
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client", "pg"],
  },
  webpack: (config, { isServer }) => {
    config.externals.push({ "pg-native": "pg-native" });

    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        crypto: false,
        stream: false,
        fs: false,
        path: false,
        os: false,
      };
    }

    config.externals.push({
      "@prisma/client": "@prisma/client",
    });

    return config;
  },
};

export default withContentlayer(nextConfig);