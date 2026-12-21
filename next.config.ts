import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/uses", destination: "/", permanent: true }];
  },
};

export default nextConfig;
