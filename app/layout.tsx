import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Audiowide, Michroma } from 'next/font/google'
import localFont from 'next/font/local'
import { Bubbles } from '@/components/aero/bubbles'
import { Taskbar } from '@/components/aero/taskbar'
import { profile, works, navNameOf } from '@/lib/works'
import './globals.css'
import './look.css'

// 제목은 굴림, 본문은 프리텐다드. 파일은 app/fonts 안에 있다
const pretendard = localFont({
  src: [
    { path: './fonts/Pretendard-Regular.subset.woff2', weight: '400' },
    { path: './fonts/Pretendard-Bold.subset.woff2', weight: '700' },
  ],
  variable: '--font-pretendard',
  adjustFontFallback: false,
})
const gulim = localFont({ src: './fonts/gulim.woff2', weight: '400', variable: '--font-gulim', adjustFontFallback: false })
const michroma = Michroma({ weight: '400', subsets: ['latin'], variable: '--font-michroma' })
const display = Audiowide({ weight: '400', subsets: ['latin'], variable: '--font-display' })

const title = '원서진 포트폴리오 — 콘텐츠 마케팅'
const description = `${profile.intro} AI 영상, 브랜드 디자인, SNS·롱폼 콘텐츠 작업 8개.`
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : 'http://localhost:3000'),
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, type: 'website', locale: 'ko_KR', images: [{ url: '/aero/og.jpg', width: 1200, height: 630 }] },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#1A8FE0' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${pretendard.variable} ${gulim.variable} ${michroma.variable} ${display.variable}`}>
      <body>
        <div className="wallpaper" aria-hidden />
        <Bubbles />
        {children}
        <Taskbar items={works.map((w) => ({ slug: w.slug, name: navNameOf(w), icon: iconOf(w) }))} />
        {process.env.NODE_ENV === 'production' && process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}

function iconOf(w: (typeof works)[number]) {
  if (w.media[0]?.src?.endsWith('.mp4')) return 'video' as const
  return w.award ? ('award' as const) : ('folder' as const)
}
