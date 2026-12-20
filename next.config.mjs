/** @type {import('next').NextConfig} */
const nextConfig = {
  // The embedded database uses sql.js (WebAssembly) and Netlify Blobs.
  // Keep them as native server dependencies so the wasm binary is loaded at runtime.
  serverExternalPackages: ['sql.js', '@netlify/blobs'],
  outputFileTracingIncludes: {
    '/*': ['./node_modules/sql.js/dist/sql-wasm.wasm'],
  },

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
        hostname: 'images.ctfassets.net',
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

  // Old press-release URLs now point to the blogs section.
  async redirects() {
    return [
      { source: '/press-releases', destination: '/blogs', permanent: true },
      { source: '/press-releases/:path*', destination: '/blogs/:path*', permanent: true },
      { source: '/category/press-release', destination: '/category/blog', permanent: true },
      { source: '/dashboard/press-releases', destination: '/dashboard/blogs', permanent: true },
      { source: '/dashboard/press-releases/:path*', destination: '/dashboard/blogs/:path*', permanent: true },
      { source: '/portfolio', destination: '/services', permanent: true },
      { source: '/portfolio/:path*', destination: '/services', permanent: true },
      { source: '/clients', destination: '/about', permanent: true },
    ]
  },

  // Reduce client-side JS: no unused polyfills.
  experimental: {
    optimizePackageImports: [],
  },
}

export default nextConfig
