/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/Hariom-Homoeo-Clinic',
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
