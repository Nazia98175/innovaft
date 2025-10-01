import { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "images.unsplash.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "admin.innovaft.com",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },

  async redirects() {
    return [
      // Redirect www to non-www
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.innovaft.com",
          },
        ],
        destination: "https://innovaft.com/:path*",
        permanent: true,
      },
      // Redirect request-a-call with query parameters to clean URL
      {
        source: "/request-a-call",
        has: [
          {
            type: "query",
            key: "step",
          },
        ],
        destination: "/request-a-call",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
