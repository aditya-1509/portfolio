import { useLayoutEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { capabilities, profiles } from './capabilities'
import { tapHaptic } from './haptics'
import { mountKitMotion } from './scrollMotion'

function KitGraphic() {
  return (
    <div className="kit-scene">
      <div className="kit-workbench">
        <div className="kit-handle" aria-hidden="true" />
        <div className="kit">
          <nav className="kit-tray" aria-label="Skill areas">
            {capabilities.map(({ id, name, kitPreview, icon: Icon, tone }) => (
              <a className="kit-tile" data-tone={tone} key={id} href={'#' + id} onClick={(event) => tapHaptic(event.nativeEvent)}>
                <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                <span>{name}</span>
                <span className="kit-tile-preview">{kitPreview}</span>
                <ArrowUpRight className="kit-tile-arrow" size={15} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <div className="kit-cover" aria-hidden="true"><span>Build kit.</span></div>
          <span className="kit-clasp kit-clasp-start" aria-hidden="true" />
          <span className="kit-clasp kit-clasp-end" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

export function BuildKitHero() {
  const heroRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const hero = heroRef.current
    if (hero) return mountKitMotion(hero)
  }, [])

  return (
    <section id="home" className="hero graph-paper" ref={heroRef} aria-labelledby="hero-title">
      <div className="frame hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">I’m Aditya Srivastava<span>.</span></h1>
          <p className="hero-role">Product Manager Intern at BlinkMoney</p>
          <p className="hero-tagline">I spot friction. <em>I build the fix.</em></p>
          <p className="hero-text">I make investing decisions clearer at BlinkMoney. I bring the same approach to explainable ML and workflow automation.</p>
        </div>
        <div className="kit-slot"><KitGraphic /></div>
        <div className="hero-links">
          <div className="hero-actions">
            <a className="action action-yellow" href="#about" onClick={(event) => tapHaptic(event.nativeEvent, 18)}>Read my story <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="action action-paper" href="#projects" onClick={(event) => tapHaptic(event.nativeEvent)}>View selected work <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
          <div className="hero-profiles">
            {profiles.map(({ label, url, icon: Icon }) => (
              <a href={url} key={label}><Icon size={16} aria-hidden="true" /> {label}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
