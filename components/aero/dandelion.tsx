'use client'

import { useEffect, useRef } from 'react'

const MAX_SEEDS = 26
const REGROW_MS = 5000

/** 민들레에 마우스를 올리거나 누르면 홀씨가 날아가고, 잠시 뒤 다시 피어난다. */
export function Dandelion() {
  const ref = useRef<HTMLElement>(null)
  const last = useRef({ x: 0, y: 0 })
  const timer = useRef(0)
  const layer = useRef<HTMLElement>(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function blow(e: React.PointerEvent, count: number) {
    const el = ref.current
    if (!el || !layer.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const radius = el.offsetWidth / 2
    // 마우스가 있는 쪽의 반대로 조금 더 밀린다
    const push = Math.max(-1, Math.min(1, (r.left + r.width / 2 - e.clientX) / (r.width / 2)))
    for (let i = 0; i < count && layer.current.childElementCount < MAX_SEEDS; i++) {
      flySeed(layer.current, el.offsetLeft + radius, el.offsetTop + radius, radius, push, i)
    }
    const hero = el.closest<HTMLElement>('.name-hero')
    hero?.setAttribute('data-blown', '')
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => hero?.removeAttribute('data-blown'), REGROW_MS)
  }

  return (
    <>
      <i className="dandelion-blown" aria-hidden />
      <i ref={layer} className="seed-layer" aria-hidden />
      <i
        ref={ref}
        className="dandelion-touch"
        aria-hidden
        onPointerEnter={(e) => {
          last.current = { x: e.clientX, y: e.clientY }
          if (e.pointerType === 'mouse') blow(e, 9)
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' || Math.hypot(e.clientX - last.current.x, e.clientY - last.current.y) < 26) return
          last.current = { x: e.clientX, y: e.clientY }
          blow(e, 2)
        }}
        onPointerDown={(e) => blow(e, 9)}
      />
    </>
  )
}

function flySeed(layer: HTMLElement, cx: number, cy: number, radius: number, push: number, order: number) {
  const rand = (a: number, b: number) => a + Math.random() * (b - a)
  const angle = rand(-1.15, -0.3) * Math.PI
  const dist = radius * rand(0.35, 0.85)
  const size = radius * rand(0.46, 0.78)
  const img = document.createElement('img')
  img.src = '/aero/seed.webp'
  img.alt = ''
  img.style.height = `${size}px`
  img.style.left = `${cx + Math.cos(angle) * dist}px`
  img.style.top = `${cy + Math.sin(angle) * dist}px`
  layer.append(img)

  // 하늘이 보이는 왼쪽 위로 날아간다. 몇 개는 오른쪽으로 가서 창 뒤로 사라진다
  const dx = radius * (order % 5 === 4 ? rand(1.6, 3.2) : -rand(1.6, 5.8) + push * 0.9)
  const dy = -radius * rand(-0.5, 1.7)
  const sway = radius * rand(0.18, 0.5)
  const turn = dx < 0 ? rand(-46, 4) : rand(-4, 46)
  const steps = 8
  const frames = Array.from({ length: steps + 1 }, (_, i) => {
    const p = i / steps
    const x = dx * (1 - (1 - p) ** 1.35)
    const y = dy * p ** 1.15 + Math.sin(p * Math.PI * 2.4 + order) * sway * p
    const rot = (dx < 0 ? -10 : 10) + turn * p + Math.sin(p * Math.PI * 3 + order) * 11
    return {
      transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${rot}deg)`,
      opacity: p === 0 ? 0 : p < 0.7 ? 1 : (1 - p) / 0.3,
    }
  })
  const fly = img.animate(frames, { duration: rand(4200, 7600), delay: order * 70 + rand(0, 160), easing: 'linear', fill: 'both' })
  fly.onfinish = () => img.remove()
}
