/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/test-z",
  assetPrefix: "/test-z/",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
