import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.GITHUB_ACTIONS === 'true' ? '/glTF-Render-Fidelity' : '');

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
