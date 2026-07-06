/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: false,
  },
  eslint: {
    // ESLint runs in CI; skip during next build to avoid v8/v9 mismatch
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig
