import Link from 'next/link'
import type { Work } from '@/lib/works'
import { LogoBox, SharedTransition } from './parts'

/** 상격별 리본 색. 최우수상은 금색, 시장상은 빨강, 우수상은 파랑 */
function rosetteOf(award: string) {
  if (award.includes('최우수')) return '/works/rosette-gold.webp'
  if (award.includes('시장')) return '/works/rosette-red.webp'
  return '/works/rosette-blue.webp'
}

export function WorkCard({ work }: { work: Work }) {
  return (
    <SharedTransition name={`work-${work.slug}`}>
      <Link href={`/work/${work.slug}`} className="card" draggable={false}>
        <LogoBox logo={work.logo} className="card-logo" />
        {work.award && (
          // 장식이라 화면 낭독기는 건너뛴다. 상 이름은 제목에 적혀 있다
          // eslint-disable-next-line @next/next/no-img-element
          <img src={rosetteOf(work.award)} alt="" className="card-rosette" draggable={false} />
        )}
        <span className="card-text">
          <strong>
            {work.title} {work.award && <span className="card-award">{work.award.replace(/\(.*\)/, '')}</span>}
          </strong>
        </span>
      </Link>
    </SharedTransition>
  )
}
