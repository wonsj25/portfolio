import Link from 'next/link'
import type { Work } from '@/lib/works'
import { LogoBox, SharedTransition } from './parts'

export function WorkCard({ work }: { work: Work }) {
  return (
    <SharedTransition name={`work-${work.slug}`}>
      <Link href={`/work/${work.slug}`} className="card" draggable={false}>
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
