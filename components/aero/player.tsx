'use client'

import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/** 누르기 전에는 영상을 내려받지 않는다. (PRD D-3) */
export function Player({ src, poster, label, duration, tall, playAt }: { src: string; poster?: string; label: string; duration?: string; tall?: boolean; playAt?: number }) {
  const ref = useRef<HTMLVideoElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [total, setTotal] = useState(() => {
    const [m, s] = (duration ?? '0:0').split(':').map(Number)
    return m * 60 + s
  })

  function toggle() {
    const v = ref.current
    if (!v) return
    if (v.paused) v.play().catch(() => setPlaying(false))
    else v.pause()
  }
  function seek(to: number) {
    const v = ref.current
    if (!v) return
    setTime(to)
    if (v.readyState > 0) v.currentTime = to
    else {
      v.addEventListener('loadedmetadata', () => (v.currentTime = to), { once: true })
      v.load()
    }
  }
  function full() {
    const v = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null
    if (document.fullscreenElement) document.exitFullscreen()
    else if (v?.requestFullscreen) v.requestFullscreen()
    else v?.webkitEnterFullscreen?.()
  }

  return (
    <div ref={frame} className={cn('player', tall && 'player-tall')}>
      <div className="screen">
        <video
          ref={ref}
          src={src}
          poster={poster}
          preload="none"
          playsInline
          aria-label={label}
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setTotal(e.currentTarget.duration)}
        />
        {!playing && (
          <button
            type="button"
            className="big-play"
            style={playAt ? { top: `${playAt}%`, bottom: 'auto', margin: '-38px auto 0' } : undefined}
            onClick={toggle}
            aria-label={`${label} 재생`}
          >
            <span aria-hidden className="tri tri-right" />
          </button>
        )}
      </div>
      <div className="controls">
        <button type="button" className="orb" onClick={toggle} aria-label={playing ? '일시정지' : '재생'}>
          <span aria-hidden className={playing ? 'pause' : 'tri tri-right'} />
        </button>
        <input
          type="range"
          min={0}
          max={total || 1}
          step={0.1}
          value={Math.min(time, total || 1)}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="재생 위치"
          aria-valuetext={`${fmt(time)} / ${fmt(total)}`}
        />
        <span className="time">
          {fmt(time)} / {fmt(total)}
        </span>
        <button type="button" className="orb" onClick={full} aria-label="전체 화면">
          <svg viewBox="0 0 16 16" width="16" aria-hidden>
            <path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="#0a4f8f" strokeWidth="2" />
          </svg>
        </button>
      </div>
    </div>
  )
}
