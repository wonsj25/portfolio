import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { Work } from '@/lib/works'
import { LogoBox, SharedTransition } from './parts'

export function WorkCard({ work, size }: { work: Work; size: 'large' | 'wide' | 'small' }) {
  return (
    <SharedTransition name={`work-${work.slug}`}>
      <Link href={`/work/${work.slug}`} className={cn('card', `card-${size}`)} draggable={false}>
        <LogoBox logo={work.logo} className="card-logo" />
        {work.award && <span className="badge card-badge">{work.award}</span>}
        <span className="card-text">
          <strong>{work.title}</strong>
          <span>{work.kind}</span>
          <span>{work.period}</span>
        </span>
      </Link>
    </SharedTransition>
  )
}
