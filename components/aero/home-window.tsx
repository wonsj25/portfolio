'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Icon, type IconName } from './parts'
import { useDrag } from './use-drag'

export function HomeWindow({ title, icon, className, children }: { title: string; icon: IconName; className?: string; children: React.ReactNode }) {
  const [folded, setFolded] = useState(false)
  const drag = useDrag<HTMLElement>()

  return (
    <section ref={drag.ref} aria-label={title} className={cn('window', className, folded && 'is-folded')}>
      <header className="titlebar" onPointerDown={drag.onPointerDown}>
        <Icon name={icon} />
        <h2>{title}</h2>
        <button
          type="button"
          className="win-btn"
          aria-expanded={!folded}
          aria-label={folded ? `${title} 창 펼치기` : `${title} 창 접기`}
          onClick={() => setFolded(!folded)}
        >
          <span aria-hidden className={folded ? 'glyph-max' : 'glyph-min'} />
        </button>
      </header>
      <div className="window-body" hidden={folded}>
        {children}
      </div>
    </section>
  )
}
