'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { Icon, type IconName } from './parts'

export function Taskbar({ items }: { items: { slug: string; short: string; icon: IconName }[] }) {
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
              <Icon name={i.icon} />
              <span>{i.short}</span>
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
              다음: {next.short}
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
