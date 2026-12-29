'use client'

import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import type { Media } from '@/lib/works'

/** 누르면 사진 보기 창에서 크게 넘겨 본다. (PRD D-4) */
export function Gallery({ items, layout }: { items: Media[]; layout: 'brand' | 'even' }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [at, setAt] = useState(0)
  const photos = items.filter((m) => m.src)
  const current = photos[at]
  const go = (d: number) => setAt((at + d + photos.length) % photos.length)

  return (
    <>
      <div className={layout === 'brand' ? 'gallery-brand' : 'gallery-even'}>
        {items.map((m, i) => {
          const cls = cn('shot', `shot-${m.ratio}`, m.span && 'shot-span')
          if (!m.src)
            return (
              <div key={i} className={cn(cls, 'shot-empty')}>
                {m.label}
                <span className="pending">[확인 필요]</span>
              </div>
            )
          return (
            <button
              key={i}
              type="button"
              className={cls}
              aria-label={`${m.alt ?? m.label} 크게 보기`}
              onClick={() => {
                setAt(photos.indexOf(m))
                dialog.current?.showModal()
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.src} alt="" loading="lazy" />
            </button>
          )
        })}
      </div>
      <dialog
        ref={dialog}
        className="viewer window"
        aria-label="사진 보기"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1)
          if (e.key === 'ArrowLeft') go(-1)
          // Esc는 사진 보기 창만 닫고 상세 창은 그대로 둔다.
          if (e.key === 'Escape') {
            e.preventDefault()
            dialog.current?.close()
          }
        }}
      >
        <div className="titlebar">
          <p>{current?.alt ?? current?.label}</p>
          <button type="button" className="win-btn win-close" aria-label="사진 보기 닫기" onClick={() => dialog.current?.close()}>
            <span aria-hidden>✕</span>
          </button>
        </div>
        {current && (
          <div className="viewer-stage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.alt ?? current.label} />
          </div>
        )}
        <div className="viewer-nav">
          <button type="button" className="gel" onClick={() => go(-1)}>
            이전
          </button>
          <span className="count">
            {at + 1} / {photos.length}
          </span>
          <button type="button" className="gel" onClick={() => go(1)}>
            다음
          </button>
        </div>
      </dialog>
    </>
  )
}
