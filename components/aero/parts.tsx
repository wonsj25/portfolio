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

/** 창 제목과 하단 바의 유리 아이콘 */
export function Icon({ name }: { name: IconName }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="icon" src={`/aero/icon-${name}.webp`} alt="" draggable={false} />
}
