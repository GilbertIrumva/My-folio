/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    qualities: [90],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
