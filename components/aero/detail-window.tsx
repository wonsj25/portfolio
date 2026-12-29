'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { useDrag } from './use-drag'

type Nav = { slug: string; short: string } | null

export function DetailWindow(props: {
  title: string
  crumb: [string, string] | string[]
  count: string
  prev: Nav
  next: Nav
  info: React.ReactNode
  children: React.ReactNode
}) {
  const { title, crumb, count, prev, next, info, children } = props
  const router = useRouter()
  const [max, setMax] = useState(false)
  const drag = useDrag<HTMLElement>()

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return
      if (document.querySelector('dialog[open]') || document.fullscreenElement) return
      if (e.key === 'Escape') return router.push('/')
      if ((e.target as HTMLElement | null)?.closest('input, textarea, [role="tablist"]')) return
      if (e.key === 'ArrowLeft' && prev) router.push(`/work/${prev.slug}`)
      if (e.key === 'ArrowRight' && next) router.push(`/work/${next.slug}`)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next, router])

  return (
    <div className={cn('detail-stage', max && 'is-max')}>
      {prev && (
        <Link href={`/work/${prev.slug}`} className="side side-prev" aria-label={`이전 활동: ${prev.short}`}>
          <span aria-hidden className="tri tri-left" />
        </Link>
      )}
      <article ref={drag.ref} className="window detail-window">
        <header className="titlebar" onPointerDown={max ? undefined : drag.onPointerDown}>
          <p>{title}</p>
          <button
            type="button"
            className="win-btn max-btn"
            aria-label={max ? '창 원래 크기로' : '창 크게'}
            aria-pressed={max}
            onClick={() => {
              drag.reset()
              setMax(!max)
            }}
          >
            <span aria-hidden className="glyph-max" />
          </button>
          <Link href="/" className="win-btn win-close" aria-label="닫기">
            <span aria-hidden>✕</span>
          </Link>
        </header>
        <div className="address">
          <Link href="/" className="gel">
            <span aria-hidden className="tri tri-left" /> 목록으로
          </Link>
          <p className="crumb">
            <span>원서진</span>
            <span>{crumb[0]}</span>
            <strong>{crumb[1]}</strong>
          </p>
          <span className="count">{count}</span>
        </div>
        <div className="detail-body">
          <div className="pane pane-info" tabIndex={0} role="region" aria-label="활동 정보">
            {info}
          </div>
          <div className="pane pane-result" tabIndex={0} role="region" aria-label="결과물과 성과">
            {children}
            <div className="bottom-nav">
              {prev ? (
                <Link href={`/work/${prev.slug}`} className="gel">
                  이전: {prev.short}
                </Link>
              ) : (
                <span />
              )}
              <Link href={next ? `/work/${next.slug}` : '/'} className="gel gel-green">
                {next ? `다음: ${next.short}` : '목록으로'}
              </Link>
            </div>
          </div>
        </div>
      </article>
      {next && (
        <Link href={`/work/${next.slug}`} className="side side-next" aria-label={`다음 활동: ${next.short}`}>
          <span aria-hidden className="tri tri-right" />
        </Link>
      )}
    </div>
  )
}
