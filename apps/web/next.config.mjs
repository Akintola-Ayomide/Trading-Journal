/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable standalone output for Docker/Railway deployments
  output: "standalone",
  images: {
    unoptimized: true,
  },
  // Transpile monorepo packages if needed
  transpilePackages: [],
};

export default nextConfig;
