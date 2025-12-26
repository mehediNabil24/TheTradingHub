import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  api: {
    bodyParser: {
      sizeLimit: "10mb",
    },
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http", // Allow HTTP protocol for localhost
        hostname: "localhost",
        port: "3000", // Specify the port your local server is running on
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "tbraja.vroomz.online",
        pathname: "/api/uploads/**",
      },
    ],
  },
};

export default nextConfig;
