'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { Icon, type IconName } from './parts'

/** 이름을 단어 사이에서 두 줄로 나눴을 때 긴 줄의 글자 수. 버튼 폭을 이름 길이에 맞추는 데 쓴다. */
function twoLineWidth(name: string) {
  const words = name.split(' ')
  return Math.min(...words.map((_, i) => Math.max(words.slice(0, i).join(' ').length, words.slice(i).join(' ').length)))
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
          <li key={i.slug} style={{ '--n': twoLineWidth(i.name) } as React.CSSProperties}>
            <Link href={`/work/${i.slug}`} aria-current={i.slug === slug ? 'page' : undefined} className="task">
              <Icon name={i.icon} />
              <span>{i.name}</span>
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
