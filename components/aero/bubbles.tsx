/** 배경에서 천천히 떠오르는 비눗방울. 움직임은 look.css의 .bubbles에 있다. */
const BUBBLES = [
  // 가로 위치, 크기, 떠오르는 시간, 시작 시점, 멈춰 있을 때의 높이
  { x: '2%', s: 92, t: 58, d: -38, y: '58%' },
  { x: '19%', s: 54, t: 72, d: -12, y: '78%' },
  { x: '37%', s: 76, t: 64, d: -50, y: '8%' },
  { x: '55%', s: 58, t: 78, d: -30, y: '66%' },
  { x: '76%', s: 84, t: 68, d: -8, y: '86%' },
  { x: '94%', s: 118, t: 62, d: -24, y: '62%' },
]

export function Bubbles() {
  return (
    <div className="bubbles" aria-hidden>
      {BUBBLES.map((b) => (
        <i
          key={b.x}
          style={{ '--x': b.x, '--s': `${b.s}px`, '--t': `${b.t}s`, '--d': `${b.d}s`, '--y': b.y } as React.CSSProperties}
        />
      ))}
    </div>
  )
}
