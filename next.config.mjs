/** @type {import('next').NextConfig} */
const nextConfig = {
  // Only use static export for GitHub Pages
  ...(process.env.GITHUB_ACTIONS && {
    output: 'export',
    basePath: '/Hariom-Homoeo-Clinic',
    images: {
      unoptimized: true,
    },
  }),
  // For Vercel, use default settings (no output/basePath)
  reactStrictMode: true,
  images: {
    ...(!process.env.GITHUB_ACTIONS && {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: '**',
        },
      ],
    }),
  },
  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
