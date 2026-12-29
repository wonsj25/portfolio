'use client'

import { useRef } from 'react'
import { awardedWorks, profile, works } from '@/lib/works'

const mrz = works.map((w) => w.period.slice(2, 7).replace('.', '')).join('<')

export function Pass() {
  const ref = useRef<HTMLDivElement>(null)

  function tilt(e: React.PointerEvent) {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`)
    el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 16}deg`)
  }
  function reset() {
    ref.current?.style.removeProperty('--rx')
    ref.current?.style.removeProperty('--ry')
  }

  const rows = [
    ['소속', profile.school],
    ['학년', profile.year],
    ['수록', `활동 ${works.length}개, 수상 ${awardedWorks.length}건`],
  ]

  return (
    <div className="pass-wrap" onPointerMove={tilt} onPointerLeave={reset}>
      <div className="pass" ref={ref}>
        <p className="pass-head">PORTFOLIO PASS</p>
        <span className="pass-chip" aria-hidden />
        <svg className="pass-photo" viewBox="0 0 100 120" role="img" aria-label="사람 모양 아이콘">
          <defs>
            <linearGradient id="ps" x2="0" y2="1">
              <stop stopColor="#1467b8" />
              <stop offset="1" stopColor="#9fdcff" />
            </linearGradient>
            <linearGradient id="pp" x2="0" y2="1">
              <stop stopColor="#ffe2b0" />
              <stop offset="1" stopColor="#f08a1c" />
            </linearGradient>
          </defs>
          <rect width="100" height="120" fill="url(#ps)" />
          <rect y="82" width="100" height="38" fill="#55b02c" />
          <path d="M18 120q0-42 32-42t32 42z" fill="url(#pp)" stroke="#fff" strokeWidth="1.5" />
          <circle cx="50" cy="52" r="22" fill="url(#pp)" stroke="#fff" strokeWidth="1.5" />
        </svg>
        <dl className="pass-info">
          <div>
            <dt>이름</dt>
            <dd className="pass-name">{profile.name}</dd>
          </div>
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="pass-mrz" aria-hidden>
          {'WON<SEOJIN<<CONTENT<MARKETING<<<<<<<'}
          <br />
          {`${mrz}<<<<<<<`}
        </p>
      </div>
    </div>
  )
}
