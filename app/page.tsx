import { Pass } from '@/components/aero/pass'
import { HomeWindow } from '@/components/aero/home-window'
import { WorkCard } from '@/components/aero/work-card'
import { awardedWorks, otherWorks, profile } from '@/lib/works'

export default function Page() {
  return (
    <main className="desktop">
      <div className="desktop-left">
        <h1 className="hero-name" data-text={profile.name}>
          <span>{profile.name}</span>
        </h1>
        <Pass />
      </div>
      <div className="desktop-right">
        <HomeWindow title="수상" icon="award" className="win-awards">
          <div className="grid-awards">
            {awardedWorks.map((w) => (
              <WorkCard key={w.slug} work={w} />
            ))}
          </div>
        </HomeWindow>
        <HomeWindow title="활동·경력" icon="folder" className="win-others">
          <div className="grid-others">
            {otherWorks.map((w) => (
              <WorkCard key={w.slug} work={w} />
            ))}
          </div>
        </HomeWindow>
      </div>
    </main>
  )
}
