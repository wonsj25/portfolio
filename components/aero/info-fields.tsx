'use client'

import { useRef, useState } from 'react'
import { Line, visibleLines } from './parts'

type Field = { key: string; label: string; lines?: string[] }

export function InfoFields({ slug, fields }: { slug: string; fields: Field[] }) {
  const shown = fields.map((f) => ({ ...f, lines: visibleLines(f.lines) })).filter((f) => f.lines.length)
  // 모바일 탭은 내 역할을 먼저 보여준다. (PRD D-8)
  const tabs = [...shown].sort((a, b) => Number(b.key === 'role') - Number(a.key === 'role'))
  const [active, setActive] = useState(tabs[0]?.key)
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  if (!shown.length) return null

  function onKeyDown(e: React.KeyboardEvent) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const i = tabs.findIndex((t) => t.key === active)
    const to = tabs[(i + step + tabs.length) % tabs.length].key
    setActive(to)
    refs.current[to]?.focus()
  }

  return (
    <>
      <div className="tabs">
        <div role="tablist" aria-label="작업 정보" onKeyDown={onKeyDown}>
          {tabs.map((t) => (
            <button
              key={t.key}
              ref={(el) => {
                refs.current[t.key] = el
              }}
              type="button"
              role="tab"
              id={`${slug}-tab-${t.key}`}
              aria-controls={`${slug}-panel-${t.key}`}
              aria-selected={active === t.key}
              tabIndex={active === t.key ? 0 : -1}
              onClick={() => setActive(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tabs.map((t) => (
          <div key={t.key} role="tabpanel" id={`${slug}-panel-${t.key}`} aria-labelledby={`${slug}-tab-${t.key}`} hidden={active !== t.key}>
            {t.lines.map((l) => (
              <p key={l}>
                <Line text={l} />
              </p>
            ))}
          </div>
        ))}
      </div>
      <div className="fields">
        {shown.map((f) => (
          <section key={f.key}>
            <h2>{f.label}</h2>
            {f.lines.map((l) => (
              <p key={l}>
                <Line text={l} />
              </p>
            ))}
          </section>
        ))}
      </div>
    </>
  )
}
