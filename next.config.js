/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  env: {
    JWT_SECRET: process.env.JWT_SECRET,
    DATABASE_URL: process.env.DATABASE_URL,
  },
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client', 'bcryptjs']
  },
  // Vercel için optimize edilmiş ayarlar
  poweredByHeader: false,
  generateEtags: false,
  compress: true,
  // API routes için timeout
  api: {
    responseLimit: false,
  }
}

module.exports = nextConfig