import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: "export",
  basePath: "/varun-blog",
  images: { unoptimized: true },
};

export default nextConfig;
