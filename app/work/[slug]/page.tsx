import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DetailWindow } from '@/components/aero/detail-window'
import { InfoFields } from '@/components/aero/info-fields'
import { LogoBox, SharedTransition, ToolList, visibleLines } from '@/components/aero/parts'
import { Results } from '@/components/aero/results'
import { getWork, navNameOf, works } from '@/lib/works'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = getWork((await params).slug)
  if (!found) return {}
  const title = `${found.work.title} — 원서진 포트폴리오`
  const description = found.work.summary.replaceAll('\n', ' ')
  return { title, description, openGraph: { title, description, images: [{ url: '/aero/og.jpg', width: 1200, height: 630 }] } }
}

export default async function WorkPage({ params }: Props) {
  const found = getWork((await params).slug)
  if (!found) notFound()
  const { work, index, prev, next } = found
  const nav = (w: typeof prev) => (w ? { slug: w.slug, name: navNameOf(w) } : null)

  return (
    <main className="detail">
      <SharedTransition name={`work-${work.slug}`}>
        <DetailWindow
          key={work.slug}
          title={work.title}
          crumb={[work.award ? '수상' : '활동·경력', navNameOf(work)]}
          count={`${index + 1} / ${works.length}`}
          prev={nav(prev)}
          next={nav(next)}
          info={
            <>
              <LogoBox logo={work.logo} className="info-logo" />
              <h1 className="info-title">{work.title}</h1>
              <p className="info-meta">
                {work.award && <span className="badge">{work.award}</span>}
                <span>{work.period}</span>
                <span>{work.kind}</span>
              </p>
              <p className="info-summary">{work.summary}</p>
              <ToolList tools={work.tools} className="info-tools" />
              <InfoFields
                slug={work.slug}
                fields={[
                  { key: 'task', label: '과제', lines: visibleLines(work.task) },
                  { key: 'role', label: '내 역할', lines: visibleLines(work.role) },
                  { key: 'intent', label: '의도', lines: visibleLines(work.intent) },
                ]}
              />
            </>
          }
        >
          <Results work={work} />
        </DetailWindow>
      </SharedTransition>
    </main>
  )
}
