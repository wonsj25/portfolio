'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { Icon, type IconName } from './parts'

/** 하단 버튼에 넣는 흰색 로고와 높이(px). 글자 크기가 서로 비슷해 보이게 맞춘 값이다. */
const LOGOS: Record<string, [src: string, height: number]> = {
  hansol: ['/works/white-hansol.webp', 18],
  lsmtron: ['/works/white-lsmtron.svg', 19],
  gochujang: ['/works/white-gochujang.webp', 33],
  acentia: ['/works/white-acentia.webp', 27],
  dreamkium: ['/works/white-dreamkium.webp', 28],
  jobcenter: ['/works/white-jobcenter.webp', 27],
  academy: ['/works/white-academy.webp', 16],
  library: ['/works/white-library.webp', 27],
}

export function Taskbar({ items }: { items: { slug: string; name: string; icon: IconName }[] }) {
  const slug = usePathname().match(/^\/work\/([^/]+)/)?.[1]
  const index = items.findIndex((i) => i.slug === slug)
  const next = index >= 0 ? items[index + 1] : undefined

  return (
    <nav aria-label="활동 바로 가기" className={cn('taskbar', index >= 0 && 'in-detail')}>
      <Link href="/" className="start" aria-label="첫 화면">
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M12 3 2.5 11.5H5V20h5v-5h4v5h5v-8.5h2.5z" fill="#fff" />
        </svg>
      </Link>
      <ul>
        {items.map((i) => (
          <li key={i.slug}>
            <Link href={`/work/${i.slug}`} aria-current={i.slug === slug ? 'page' : undefined} className="task">
              {LOGOS[i.slug] ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={LOGOS[i.slug][0]} alt="" style={{ height: LOGOS[i.slug][1] }} draggable={false} />
                  <span className="task-name">{i.name}</span>
                </>
              ) : (
                <>
                  <Icon name={i.icon} />
                  <span>{i.name}</span>
                </>
              )}
            </Link>
          </li>
        ))}
      </ul>
      {index >= 0 && (
        <div className="mobile-nav">
          <span className="count">
            {index + 1} / {items.length}
          </span>
          <Link href="/" className="gel">
            목록
          </Link>
          {next && (
            <Link href={`/work/${next.slug}`} className="gel gel-green">
              다음: {next.name}
            </Link>
          )}
        </div>
      )}
      <Clock />
    </nav>
  )
}

function Clock() {
  const [now, setNow] = useState('')
  useEffect(() => {
    const tick = () => setNow(new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false }))
    tick()
    const id = setInterval(tick, 10_000)
    return () => clearInterval(id)
  }, [])
  return <time className="clock">{now}</time>
}
