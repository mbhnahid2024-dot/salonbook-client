import type { NextConfig } from "next";

const SERVER_URL = (process.env.SERVER_URL || "http://localhost:5000").replace(
  /\/+$/,
  "",
);

const nextConfig: NextConfig = {
  async rewrites() {
    // The browser only talks to this site. /api/* is forwarded to the Express server.
    return [{ source: "/api/:path*", destination: `${SERVER_URL}/api/:path*` }];
  },
};

export default nextConfig;
