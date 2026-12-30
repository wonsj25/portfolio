import { showPending, type Media, type Work } from '@/lib/works'
import { Gallery } from './gallery'
import { Pending } from './parts'
import { Player } from './player'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function Caption({ m }: { m: Media }) {
  if (!m.title) return null
  return (
    <>
      <p className="caption">
        <span>{m.title}</span>
        {m.duration && <span className="time">{m.duration}</span>}
      </p>
      {m.desc && <p className="caption-desc">{m.desc}</p>}
    </>
  )
}

/** 인스타그램 피드처럼 표지를 칸마다 나누고, 칸을 누르면 그 게시물을 연다. (PRD D-6) */
function CardStrip({ m }: { m: Media }) {
  const parts = m.parts ?? 3
  return (
    <div>
      <div className="strip">
        {Array.from({ length: parts }, (_, i) => {
          const href = m.hrefs?.[i]
          const image = (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={m.src}
              alt={!m.hrefs && i === 0 ? (m.alt ?? m.label) : ''}
              loading="lazy"
              style={{ width: `${parts * 100}%`, marginLeft: `${i * -100}%` }}
            />
          )
          if (!href)
            return (
              <span key={i} className="strip-cell">
                {image}
              </span>
            )
          return (
            <a key={i} href={href} {...ext} className="strip-cell" aria-label={`${m.title} 게시물 ${i + 1} 새 탭에서 보기`}>
              {image}
              <span aria-hidden className="go">
                ↗
              </span>
            </a>
          )
        })}
      </div>
      <Caption m={m} />
    </div>
  )
}

/** 블로그 표지. 카드뉴스 칸과 같은 높이의 정사각형으로 놓는다. */
function BlogStrip({ m }: { m: Media }) {
  return (
    <div className="strip strip-square">
      {m.covers!.map((c) => (
        <div key={c.href}>
          <a href={c.href} {...ext} className="strip-cell" aria-label={`블로그 ${c.title} 새 탭에서 보기`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.src} alt="" loading="lazy" />
            <span aria-hidden className="go">
              ↗
            </span>
          </a>
          <p className="caption">{c.title}</p>
        </div>
      ))}
    </div>
  )
}

/** 유튜브 영상. 릴스와 같은 재생창 모양이고, 어디를 눌러도 유튜브가 새 탭으로 열린다. */
function YouTube({ m }: { m: Media }) {
  return (
    <div className="tube">
      <a href={m.href} {...ext} className="player" aria-label={`${m.title} 유튜브 새 탭에서 보기`}>
        <span className="screen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={m.src} alt="" loading="lazy" />
          <span aria-hidden className="big-play">
            <span className="tri tri-right" />
          </span>
        </span>
        <span aria-hidden className="controls">
          <span className="orb">
            <span className="tri tri-right" />
          </span>
          <span className="track" />
          <span className="time">{m.duration}</span>
        </span>
      </a>
      <Caption m={{ ...m, duration: undefined }} />
    </div>
  )
}

function MediaBlocks({ media, work }: { media: Media[]; work: Work }) {
  const videos = media.filter((m) => m.src?.endsWith('.mp4'))
  const tubes = media.filter((m) => m.href && !videos.includes(m))
  const cards = media.filter((m) => m.ratio === 'cards')
  const photos = media.filter((m) => !videos.includes(m) && !tubes.includes(m) && !cards.includes(m))
  return (
    <>
      {cards.length > 0 && (
        <div className="grid-two">
          {cards.map((m) => (m.covers ? <BlogStrip key={m.label} m={m} /> : <CardStrip key={m.src} m={m} />))}
        </div>
      )}
      {tubes.length > 0 && (
        <div className="grid-two">
          {tubes.map((m) => (
            <YouTube key={m.href} m={m} />
          ))}
        </div>
      )}
      {photos.length > 0 && <Gallery items={photos} layout={work.award ? 'brand' : 'even'} />}
      {videos.length > 0 && (
        <div className={videos.length > 1 ? 'grid-two' : undefined}>
          {videos.map((m) => (
            <div key={m.src} className="clip">
              <Player src={m.src!} poster={m.poster} duration={m.duration} label={m.title ?? work.title} tall={m.ratio === 'story'} playAt={m.playAt} />
              {m.href && (
                <a href={m.href} {...ext} className="go" aria-label={`${m.title} 인스타그램 새 탭에서 보기`}>
                  ↗
                </a>
              )}
              <Caption m={m.title ? { ...m, duration: undefined } : m} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export function Results({ work }: { work: Work }) {
  const media = work.media.filter((m) => showPending || m.src || m.covers)
  const sections = [...new Set(media.flatMap((m) => m.section ?? []))]
  const o = work.outcome
  const tube = media.find((m) => m.href && !m.src?.endsWith('.mp4'))

  return (
    <>
      <section className="result">
        <div className="result-head">
          <h2>결과물</h2>
          {media.some((m) => m.hrefs) ? (
            <p>
              <span role="img" aria-label="화살표 아이콘" className="go">
                ↗
              </span>
              을 누르면 해당 사이트로 이동합니다
            </p>
          ) : (
            tube && <p>재생 버튼을 누르면 유튜브로 이동합니다</p>
          )}
        </div>
        {work.resultNote?.map((n) => <p key={n}>{n}</p>)}
        {sections.length > 0 && (
          <div className="parts">
            {sections.map((name) => {
              const items = media.filter((m) => m.section === name)
              return (
                // 하나뿐인 구역은 넓은 화면에서 반 칸만 차지해 옆 구역과 나란히 놓인다
                <section key={name} className={items.length === 1 ? 'part part-half' : 'part'}>
                  <h3>{name}</h3>
                  <MediaBlocks media={items} work={work} />
                </section>
              )
            })}
          </div>
        )}
        <MediaBlocks media={media.filter((m) => !m.section)} work={work} />
        {work.links && (
          <ul className="links" aria-label="바깥 링크">
            {work.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} {...ext} className="gel">
                  {l.label} <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
      {(o || (o === undefined && showPending)) && (
        <section className="result outcome">
          <h2>성과</h2>
          {o ? (
            <>
              <p className="headline">{o.headline}</p>
              {o.caption && <p>{o.caption}</p>}
              {o.notes?.map((n) => <p key={n}>{n}</p>)}
            </>
          ) : (
            <p>
              <Pending />
            </p>
          )}
        </section>
      )}
    </>
  )
}
