import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { tapHaptic } from './haptics'

const chapters = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

function useCurrentChapter() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const sections = chapters.map(({ id }) => document.getElementById(id)).filter((section) => section !== null)
    const workIntro = document.querySelector<HTMLElement>('.work-arrival')
    let frame = 0
    function updateCurrent() {
      frame = 0
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        setCurrent(sections.length - 1)
        return
      }

      const line = window.innerHeight * .34
      const visible = sections.reduce((active, section, index) => {
        const marker = section.id === 'projects' && workIntro?.offsetHeight ? workIntro : section
        return marker.getBoundingClientRect().top <= line ? index : active
      }, 0)
      setCurrent(visible)
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateCurrent)
    }

    const initialTarget = document.getElementById(window.location.hash.slice(1))
    if (initialTarget && window.scrollY === 0) initialTarget.scrollIntoView({ behavior: 'instant' })
    updateCurrent()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return current
}

function Header({ current }: { current: number }) {
  return (
    <header className="site-header" data-chapter={chapters[current].id}>
      <div className="frame header-inner">
        <a className="wordmark" href="#home">
          <span className="monogram" aria-hidden="true">as.</span>
          <span>Aditya Srivastava</span>
        </a>
        <nav aria-label="Primary" className="nav-links">
          {chapters.slice(1, -1).map(({ id, label }, index) => (
            <a key={id} href={'#' + id} aria-current={current === index + 1 ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <a className="action header-contact" href="#contact">Get in touch <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </header>
  )
}

function ChapterDock({ current }: { current: number }) {
  const previous = chapters[current - 1]
  const next = chapters[current + 1]

  return (
    <nav className="chapter-dock" aria-label="Page sections">
      {previous
        ? <a href={'#' + previous.id} onClick={(event) => tapHaptic(event.nativeEvent)} aria-label={'Previous section: ' + previous.label}><ArrowLeft size={17} aria-hidden="true" /></a>
        : <span className="dock-inactive" aria-hidden="true"><ArrowLeft size={17} /></span>}
      <span className="dock-title">{chapters[current].label}</span>
      <div className="dock-markers" aria-hidden="true">
        {chapters.map(({ id }, index) => <span key={id} data-current={index === current} />)}
      </div>
      {next
        ? <a href={'#' + next.id} onClick={(event) => tapHaptic(event.nativeEvent)} aria-label={'Next section: ' + next.label}><ArrowRight size={17} aria-hidden="true" /></a>
        : <span className="dock-inactive" aria-hidden="true"><ArrowRight size={17} /></span>}
    </nav>
  )
}

export function Navigation({ children }: { children: ReactNode }) {
  const current = useCurrentChapter()

  return (
    <>
      <Header current={current} />
      {children}
      <ChapterDock current={current} />
    </>
  )
}
