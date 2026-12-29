import * as React from 'react'
import { cn } from '@/lib/utils'
import { showPending, TBD, TOOLS, type OrgLogo, type ToolId } from '@/lib/works'

const NativeViewTransition = (
  React as unknown as { ViewTransition?: React.ComponentType<{ name: string; children: React.ReactNode }> }
).ViewTransition

/** 카드가 상세 창으로 커지는 효과. 지원하지 않는 브라우저에서는 바로 바뀐다. */
export function SharedTransition({ name, children }: { name: string; children: React.ReactNode }) {
  if (!NativeViewTransition) return <>{children}</>
  return <NativeViewTransition name={name}>{children}</NativeViewTransition>
}

export function Pending() {
  return <span className="pending">{TBD}</span>
}

/** 제출용 주소에서 보여줄 줄만 남긴다. 비어 있으면 만드는 동안에만 [확인 필요]를 넣는다. */
export function visibleLines(lines?: string[]) {
  if (!lines?.length) return showPending ? [TBD] : []
  return showPending ? lines : lines.filter((l) => !l.includes(TBD))
}

export function Line({ text }: { text: string }) {
  if (!text.includes(TBD)) return <>{text}</>
  const [before, after] = text.split(TBD)
  return (
    <>
      {before}
      <Pending />
      {after}
    </>
  )
}

export function LogoBox({ logo, className }: { logo: OrgLogo; className?: string }) {
  return (
    <span className={cn('logo-box', logo.dark && 'logo-box-dark', className)}>
      {logo.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logo.src} alt={logo.alt} draggable={false} />
      ) : (
        <span className="logo-text">{logo.alt}</span>
      )}
    </span>
  )
}

export function ToolList({ tools, className }: { tools: readonly ToolId[]; className?: string }) {
  return (
    <div className={cn('tools', className)}>
      <span className="tools-label">활용툴 :</span>
      <ul>
        {tools.map((id) => (
          <li key={id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={TOOLS[id].src} alt="" draggable={false} />
            <span>{TOOLS[id].name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export type IconName = 'award' | 'folder' | 'video'

export function Icon({ name }: { name: IconName }) {
  if (name === 'video')
    return (
      <svg className="icon" viewBox="0 0 20 20" aria-hidden>
        <rect x="1" y="3" width="18" height="14" rx="3" fill="#2b8fe0" stroke="#0b5ca8" />
        <rect x="2" y="4" width="16" height="6" rx="2" fill="#fff" opacity=".35" />
        <path d="M8 6.5v7l6-3.5z" fill="#fff" />
      </svg>
    )
  if (name === 'folder')
    return (
      <svg className="icon" viewBox="0 0 20 20" aria-hidden>
        <path d="M1 5q0-1.5 1.5-1.5H8l2 2h7.5Q19 5.5 19 7v8.5q0 1.5-1.5 1.5h-15Q1 17 1 15.5z" fill="#4da31c" />
        <path d="M1 9h18v6.5q0 1.5-1.5 1.5h-15Q1 17 1 15.5z" fill="#8fdc4a" />
      </svg>
    )
  return (
    <svg className="icon" viewBox="0 0 20 20" aria-hidden>
      {[0, 30, 60].map((a) => (
        <rect key={a} x="3" y="3" width="14" height="14" rx="2" fill="#f28a13" transform={`rotate(${a} 10 10)`} />
      ))}
      <circle cx="10" cy="10" r="4.5" fill="#fff3d6" stroke="#c96a00" />
    </svg>
  )
}
