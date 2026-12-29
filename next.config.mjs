/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  env: {
    // Vercel 제출용(production) 주소에서는 [확인 필요]를 숨긴다. 로컬 확인: NEXT_PUBLIC_SUBMIT=1
    NEXT_PUBLIC_SUBMIT: process.env.NEXT_PUBLIC_SUBMIT ?? (process.env.VERCEL_ENV === 'production' ? '1' : ''),
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

export default nextConfig
