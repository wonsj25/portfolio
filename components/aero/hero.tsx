function Orb({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 40})`}>
      <circle r="40" fill="url(#orb-body)" />
      <circle r="38.6" fill="none" stroke="url(#orb-rim)" strokeWidth="2.6" />
      <path d="M-29 9A31 31 0 0 0 18 25A36 36 0 0 1-29 9Z" fill="#fff" opacity=".55" />
      <ellipse cx="-13" cy="-21" rx="14" ry="7.5" transform="rotate(-32 -13 -21)" fill="url(#orb-shine)" />
      <circle cx="21" cy="17" r="3" fill="#fff" opacity=".85" />
    </g>
  )
}

function Spark({ x, y, s }: { x: number; y: number; s: number }) {
  return <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" fill="#fff" />
}

function Rings({ x, y, radii }: { x: number; y: number; radii: number[] }) {
  return (
    <g fill="none" stroke="#fff">
      {radii.map((r, i) => (
        <circle key={r} cx={x} cy={y} r={r} strokeWidth={i % 2 ? 1.2 : 4} opacity={i % 2 ? 0.6 : 0.24} />
      ))}
    </g>
  )
}

/** 첫 화면의 이름. 양옆 장식은 그림일 뿐이라 화면 낭독기가 읽지 않는다. */
export function Hero({ name }: { name: string }) {
  return (
    <div className="hero">
      <svg viewBox="0 0 560 220" aria-hidden>
        <defs>
          <radialGradient id="orb-body" cx=".5" cy=".5" r=".5">
            <stop offset=".45" stopColor="#fff" stopOpacity=".06" />
            <stop offset=".78" stopColor="#9fe8ff" stopOpacity=".32" />
            <stop offset=".92" stopColor="#d9c8ff" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" stopOpacity=".75" />
          </radialGradient>
          <linearGradient id="orb-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".35" stopColor="#8fe3ff" />
            <stop offset=".6" stopColor="#ffd3f1" />
            <stop offset=".8" stopColor="#d5f7a0" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <linearGradient id="orb-shine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".95" />
            <stop offset="1" stopColor="#fff" stopOpacity=".15" />
          </linearGradient>
          <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d8f76f" />
            <stop offset=".5" stopColor="#7ed035" />
            <stop offset="1" stopColor="#2f9420" />
          </linearGradient>
          <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".3" stopColor="#d9f8ff" stopOpacity=".75" />
            <stop offset=".7" stopColor="#d4f79a" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <Rings x={82} y={92} radii={[30, 42, 56, 64]} />
        <Rings x={474} y={112} radii={[52, 62, 74]} />

        <path d="M8 190C120 128 210 214 330 184S490 116 554 142C486 130 430 176 334 196S130 158 8 190Z" fill="url(#ribbon)" />
        <path d="M30 204C150 164 230 216 340 200S480 156 546 168" fill="none" stroke="url(#ribbon)" strokeWidth="2" />

        {/* 물방울 맺힌 잎 */}
        <g transform="translate(92 176)">
          <path d="M0 0C-8-44-40-62-74-60C-70-24-40 0 0 0Z" fill="url(#leaf)" />
          <path d="M-4-4C-22-28-42-46-68-56" fill="none" stroke="#efffc4" strokeWidth="1.6" opacity=".8" />
          <path d="M-14-24C-26-44-46-55-68-57C-50-46-32-36-14-24Z" fill="#fff" opacity=".35" />
          <path d="M0 0C-14-50 4-88 36-106C50-66 36-22 0 0Z" fill="url(#leaf)" />
          <path d="M2-6C6-42 18-74 34-98" fill="none" stroke="#efffc4" strokeWidth="1.6" opacity=".8" />
          <path d="M-4-34C-4-66 12-90 32-101C18-80 6-58-4-34Z" fill="#fff" opacity=".38" />
          <Orb x={24} y={-52} r={7} />
          <Orb x={-42} y={-24} r={5} />
        </g>

        <Orb x={474} y={96} r={42} />
        <Orb x={524} y={156} r={17} />
        <Orb x={428} y={34} r={11} />
        <Orb x={48} y={52} r={17} />
        <Orb x={78} y={22} r={7} />

        <Spark x={446} y={150} s={1.1} />
        <Spark x={520} y={40} s={1.5} />
        <Spark x={150} y={34} s={1.2} />
      </svg>
      <h1 className="hero-name">{name}</h1>
    </div>
  )
}
