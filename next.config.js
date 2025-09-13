/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    domains: ['res.cloudinary.com', 'images.pexels.com']
  },
  experimental: {
    serverActions: true
  },
  output: 'export', // 👈 enables static HTML export
  images: {
    unoptimized: true, // 👈 required if you’re using next/image
  },
};

module.exports = nextConfig;