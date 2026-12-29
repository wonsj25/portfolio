import { showPending, type Media, type Work } from '@/lib/works'
import { Gallery } from './gallery'
import { Pending } from './parts'
import { Player } from './player'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function Caption({ m }: { m: Media }) {
  if (!m.title) return null
  return (
    <p className="caption">
      <span>{m.title}</span>
      {m.duration && <span className="time">{m.duration}</span>}
    </p>
  )
}

function CardStrip({ m }: { m: Media }) {
  return (
    <div>
      <div className="strip">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={m.src} alt={m.alt ?? m.label} loading="lazy" />
        {m.hrefs && (
          <div className="strip-links">
            {m.hrefs.map((href, i) => (
              <a key={href} href={href} {...ext} aria-label={`${m.title} 게시물 ${i + 1} 새 탭에서 보기`} />
            ))}
          </div>
        )}
      </div>
      <Caption m={m} />
    </div>
  )
}

function YouTube({ m }: { m: Media }) {
  return (
    <div>
      <a href={m.href} {...ext} className="thumb" aria-label={`${m.title} 유튜브 새 탭에서 보기`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={m.src} alt="" loading="lazy" />
        <span aria-hidden className="big-play">
          <span className="tri tri-right" />
        </span>
      </a>
      <Caption m={m} />
    </div>
  )
}

export function Results({ work }: { work: Work }) {
  const media = work.media.filter((m) => showPending || m.src)
  const videos = media.filter((m) => m.src?.endsWith('.mp4'))
  const tubes = media.filter((m) => m.href)
  const cards = media.filter((m) => m.ratio === 'cards')
  const photos = media.filter((m) => !videos.includes(m) && !tubes.includes(m) && !cards.includes(m))
  const o = work.outcome

  return (
    <>
      <section className="result">
        <h2>결과물</h2>
        {work.resultNote && <p>{work.resultNote}</p>}
        {cards.length > 0 && (
          <div className="grid-two">
            {cards.map((m) => (
              <CardStrip key={m.src} m={m} />
            ))}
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
              <div key={m.src}>
                <Player src={m.src!} poster={m.poster} duration={m.duration} label={m.title ?? work.title} tall={m.ratio === 'story'} />
                <Caption m={m.title ? { ...m, duration: undefined } : m} />
              </div>
            ))}
          </div>
        )}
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
