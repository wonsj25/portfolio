import { useRef } from 'react'

/** PC에서 창 제목줄을 끌어 옮긴다. 제목줄이 화면 밖으로 나가지 않게 막는다. */
export function useDrag<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const pos = useRef({ x: 0, y: 0 })

  function onPointerDown(e: React.PointerEvent<HTMLElement>) {
    const el = ref.current
    if (!el || e.button !== 0 || !matchMedia('(min-width: 1024px)').matches) return
    if ((e.target as HTMLElement).closest('button, a')) return
    e.preventDefault()
    const bar = e.currentTarget
    const start = { x: e.clientX - pos.current.x, y: e.clientY - pos.current.y }
    const r = el.getBoundingClientRect()
    const home = { left: r.left - pos.current.x, top: r.top - pos.current.y }
    const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)
    const move = (ev: PointerEvent) => {
      pos.current = {
        x: clamp(ev.clientX - start.x, 120 - r.width - home.left, innerWidth - 120 - home.left),
        y: clamp(ev.clientY - start.y, -home.top, innerHeight - 110 - home.top),
      }
      el.style.translate = `${pos.current.x}px ${pos.current.y}px`
    }
    const end = () => {
      bar.removeEventListener('pointermove', move)
      bar.removeEventListener('pointerup', end)
      bar.removeEventListener('pointercancel', end)
    }
    bar.setPointerCapture(e.pointerId)
    bar.addEventListener('pointermove', move)
    bar.addEventListener('pointerup', end)
    bar.addEventListener('pointercancel', end)
  }

  function reset() {
    pos.current = { x: 0, y: 0 }
    if (ref.current) ref.current.style.translate = ''
  }

  return { ref, onPointerDown, reset }
}
