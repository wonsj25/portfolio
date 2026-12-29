import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Gugi, Michroma, Nanum_Gothic } from 'next/font/google'
import { Taskbar } from '@/components/aero/taskbar'
import { profile, works } from '@/lib/works'
import './globals.css'

const gugi = Gugi({ weight: '400', preload: false, variable: '--font-gugi' })
const nanum = Nanum_Gothic({ weight: ['400', '700', '800'], preload: false, variable: '--font-nanum' })
const michroma = Michroma({ weight: '400', subsets: ['latin'], variable: '--font-michroma' })

const title = '원서진 포트폴리오 — 콘텐츠 마케팅'
const description =
  profile.intro ?? '아주대 경영학과 원서진의 콘텐츠 마케팅 포트폴리오. AI 영상, 브랜드 디자인, SNS·롱폼 콘텐츠 작업 7개.'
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
    <html lang="ko" className={`${gugi.variable} ${nanum.variable} ${michroma.variable}`}>
      <body>
        <div className="wallpaper" aria-hidden />
        {children}
        <Taskbar items={works.map((w) => ({ slug: w.slug, short: w.short, icon: iconOf(w) }))} />
        {process.env.NODE_ENV === 'production' && process.env.VERCEL && <Analytics />}
      </body>
    </html>
  )
}

function iconOf(w: (typeof works)[number]) {
  if (w.media[0]?.src?.endsWith('.mp4')) return 'video' as const
  return w.award ? ('award' as const) : ('folder' as const)
}
