'use client'

import { useRef } from 'react'
import { profile, TOOLS } from '@/lib/works'

export function Pass() {
  const ref = useRef<HTMLDivElement>(null)

  function tilt(e: React.PointerEvent) {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
    const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
    el.style.setProperty('--ry', `${(x - 0.5) * 24}deg`)
    el.style.setProperty('--rx', `${(0.5 - y) * 18}deg`)
    // 빛이 마우스를 따라온다 (look.css의 .pass-glare)
    el.style.setProperty('--gx', `${x * 100}%`)
    el.style.setProperty('--gy', `${y * 100}%`)
  }
  function reset() {
    ref.current?.style.removeProperty('--rx')
    ref.current?.style.removeProperty('--ry')
  }

  return (
    <div className="pass-wrap" onPointerMove={tilt} onPointerLeave={reset}>
      <div className="pass" ref={ref}>
        <p className="pass-head">PORTFOLIO PASS</p>
        <span className="pass-chip" aria-hidden />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="pass-photo" src="/aero/pass-photo.jpg" alt={`${profile.name} 증명사진`} draggable={false} />
        <dl className="pass-info">
          <div>
            <dt>이름</dt>
            <dd>{profile.name}</dd>
          </div>
          <div>
            <dt>소속</dt>
            <dd>{profile.school}</dd>
          </div>
          <div>
            <dt>활용툴</dt>
            <dd>
              <ul>
                {profile.tools.map((id) => (
                  <li key={id}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={TOOLS[id].src} alt={TOOLS[id].name} draggable={false} />
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <span className="pass-glare" aria-hidden />
        <p className="pass-mrz" aria-hidden>
          {'WON<SEOJIN<<CONTENT<MARKETING<<<<<<<'}
        </p>
      </div>
    </div>
  )
}
