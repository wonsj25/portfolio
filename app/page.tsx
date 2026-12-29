import { ContactCard } from '@/components/aero/contact-card'
import { Pass } from '@/components/aero/pass'
import { HomeWindow } from '@/components/aero/home-window'
import { Pending } from '@/components/aero/parts'
import { WorkCard } from '@/components/aero/work-card'
import { awardedWorks, otherWorks, profile, showPending } from '@/lib/works'

export default function Page() {
  return (
    <main className="desktop">
      <div className="desktop-left">
        <h1 className="hero-name" data-text={profile.name}>
          <span>{profile.name}</span>
        </h1>
        {(profile.intro || showPending) && (
          <p className="intro-pill">{profile.intro ?? <>한 줄 소개 <Pending /></>}</p>
        )}
        <Pass />
      </div>
      <div className="desktop-right">
        <HomeWindow title={`수상 ${awardedWorks.length}`} icon="award" className="win-awards">
          <div className="grid-awards">
            {awardedWorks.map((w, i) => (
              <WorkCard key={w.slug} work={w} size={i === 0 ? 'large' : i === 1 ? 'wide' : 'small'} />
            ))}
          </div>
        </HomeWindow>
        <HomeWindow title={`활동·경력 ${otherWorks.length}`} icon="folder" className="win-others">
          <div className="grid-others">
            {otherWorks.map((w) => (
              <WorkCard key={w.slug} work={w} size="small" />
            ))}
            <ContactCard />
          </div>
        </HomeWindow>
      </div>
    </main>
  )
}
