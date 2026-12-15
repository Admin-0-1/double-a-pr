/** @type {import('next').NextConfig} */
const nextConfig = {
  // ISR-friendly caching: public pages use per-route `revalidate`; auth areas
  // use `force-dynamic`. cacheComponents=false keeps the build compatible with
  // the SSR patterns used below.
  cacheComponents: false,

  // Aggressive image optimization: only allow the domains we actually use so
  // the Next.js image optimizer doesn't fetch from arbitrary URLs (saves
  // build/edge function invocations on Netlify).
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.ctfassets.net', // Cloudinary-style / Supabase storage
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
      {
        protocol: 'https',
        hostname: '*.cloudflare.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year cache for optimized images
  },

  // Compress responses to reduce bandwidth (Netlify bandwidth credits).
  compress: true,

  // Reduce client-side JS: no unused polyfills.
  experimental: {
    optimizePackageImports: [],
  },
}

export default nextConfig
