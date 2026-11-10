import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export interface TimezoneClock {
  tz: string
  label: string
}

interface WorkPageHeroProps {
  imageSrc?: string
  imageAlt?: string
  videoSrc?: string
  poster?: string
  videoType?: 'video' | 'iframe'
  topWord: string
  bottomWord: string
  rightWord?: string
  clocks?: TimezoneClock[]
  showClocks?: boolean
  children?: ReactNode
}

function WorldClocks({ clocks }: { clocks: TimezoneClock[] }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="work-clocks">
      {clocks.map(({ tz, label }) => (
        <span key={tz}>
          {label}{' '}
          <time>{new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(now)}</time>
        </span>
      ))}
    </div>
  )
}

export function WorkPageHero({
  imageSrc,
  imageAlt = '',
  videoSrc,
  poster,
  videoType = 'video',
  topWord,
  bottomWord,
  rightWord,
  clocks = [],
  showClocks = true,
  children,
}: WorkPageHeroProps) {
  const section = useRef<HTMLElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const words = useRef<HTMLDivElement>(null)
  const headingId = useId()
  const title = [topWord, rightWord, bottomWord].filter(Boolean).join(' ')

  useGSAP(() => {
    const responsive = gsap.matchMedia()
    responsive.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        scrollTrigger: { trigger: section.current, start: 'top 55%', end: 'top 12%', scrub: true },
      })
        .to(media.current, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none' }, 0)
        .to(words.current, { y: -18, ease: 'none' }, 0)
    })
    return () => responsive.revert()
  }, { scope: section })

  return (
    <section className="work-section" id="projects" aria-labelledby={headingId} ref={section}>
      <div className="page-width">
        <div className="work-heading" ref={words}>
          <h2 id={headingId}>{title}</h2>
          {showClocks && clocks.length > 0 && <WorldClocks clocks={clocks} />}
        </div>
        <div className="work-media" ref={media} data-moment="work-media-expansion">
          {videoSrc ? (
            videoType === 'iframe' ? (
              <iframe src={videoSrc} title={title} loading="lazy" allowFullScreen />
            ) : (
              <video src={videoSrc} poster={poster} preload="none" controls playsInline aria-label={title} />
            )
          ) : (
            <img src={imageSrc} alt={imageAlt} width={1360} height={900} loading="lazy" />
          )}
        </div>
        {children}
      </div>
    </section>
  )
}
