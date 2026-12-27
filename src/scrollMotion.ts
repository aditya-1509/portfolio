import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function refreshScrollScenes() {
  ScrollTrigger.refresh()
}

const motionAllowed = '(prefers-reduced-motion: no-preference)'

export function mountKitMotion(hero: HTMLElement) {
  const lid = hero.querySelector('.kit-cover')
  const caseBody = hero.querySelector('.kit-workbench')
  const media = gsap.matchMedia(hero)
  if (!lid || !caseBody) return () => media.revert()

  media.add(motionAllowed, () => {
    gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: { trigger: hero, start: 'top top', end: 'center top', scrub: .3 },
    })
      .to(caseBody, { rotation: 0 }, 0)
      .to(lid, { '--scroll-lid': '-125deg' }, 0)
  })

  return () => media.revert()
}

export function mountGalleryMotion(section: HTMLElement) {
  const arrival = section.querySelector('.work-arrival')
  const red = section.querySelector('.work-curtain-red')
  const dark = section.querySelector('.work-curtain-dark')
  const title = section.querySelector<HTMLElement>('.work-arrival-title')
  const reel = section.querySelector<HTMLVideoElement>('.work-arrival-video')
  const gallery = section.querySelector('#projects')
  const chapters = section.querySelectorAll('.project-chapter')
  const media = gsap.matchMedia(section)
  if (!arrival || !red || !dark || !title || !gallery || !chapters.length) return () => media.revert()

  media.add(motionAllowed, () => {
    section.dataset.galleryScene = 'active'
    const reelTime = { progress: 0 }
    const source = reel?.dataset.src

    function syncReelFrame() {
      if (!reel || reel.readyState < 2 || reel.seeking || !Number.isFinite(reel.duration)) return
      const time = reelTime.progress * Math.max(0, reel.duration - 1 / 30)
      if (Math.abs(reel.currentTime - time) >= 1 / 30) reel.currentTime = time
    }

    reel?.addEventListener('loadeddata', syncReelFrame)
    reel?.addEventListener('seeked', syncReelFrame)
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: arrival,
        start: 'top 80%',
        end: 'bottom bottom',
        scrub: .27,
        invalidateOnRefresh: true,
        onToggle: ({ isActive }) => {
          if (isActive && reel && source && !reel.getAttribute('src')) {
            reel.preload = 'auto'
            reel.src = source
          }
        },
      },
    })

    timeline
      .fromTo(red, { yPercent: 95 }, { yPercent: -15, duration: .50, ease: 'power2.inOut' }, 0)
      .fromTo(dark, { yPercent: 105 }, { yPercent: -15, duration: .35, ease: 'power2.inOut' }, .37)
      .to(reelTime, { progress: 1, duration: .56, ease: 'none', onUpdate: syncReelFrame }, .42)
      .fromTo(title, { yPercent: 58, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .19, ease: 'power2.out' }, .59)
      .to(title, {
        x: () => {
          const width = document.documentElement.clientWidth
          return width > 800 ? gallery.getBoundingClientRect().left + title.offsetWidth * .28 - width / 2 : 0
        },
        y: () => -Math.min(window.innerHeight * .31, 260),
        scale: .56,
        autoAlpha: 0,
        duration: .25,
        ease: 'power2.inOut',
      }, .85)

    chapters.forEach((chapter) => {
      const frame = chapter.querySelector('.project-frame')
      const card = chapter.querySelector('.project')
      const body = chapter.querySelector('.project-body')
      if (!frame || !card || !body) return

      gsap.timeline({
        scrollTrigger: {
          trigger: frame,
          start: 'top 96%',
          end: 'top 35%',
          scrub: .22,
        },
      })
        .fromTo(card, {
          y: 74,
          scale: .91,
          opacity: .32,
          clipPath: 'inset(11% 4% 8% 4% round 13px)',
        }, {
          y: 0,
          scale: 1,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0% round 13px)',
          duration: .88,
          ease: 'power2.inOut',
        }, 0)
        .fromTo(body, { y: 15, opacity: .65 }, { y: 0, opacity: 1, duration: .67, ease: 'power2.out' }, .21)
    })

    return () => {
      delete section.dataset.galleryScene
      reel?.removeEventListener('loadeddata', syncReelFrame)
      reel?.removeEventListener('seeked', syncReelFrame)
      if (reel?.getAttribute('src')) {
        reel.removeAttribute('src')
        reel.preload = 'none'
        reel.load()
      }
    }
  })

  return () => media.revert()
}

export function mountNotebookMotion(section: HTMLElement) {
  const slot = section.querySelector('.notebook-slot')
  const cover = section.querySelector('.notebook-cover')
  const book = section.querySelector('.field-book')
  const media = gsap.matchMedia(section)
  if (!slot || !cover || !book) return () => media.revert()

  media.add(motionAllowed, () => {
    section.dataset.notebookScene = 'active'
    gsap.timeline({
      scrollTrigger: { trigger: slot, start: 'top 92%', end: 'top 38%', scrub: .3 },
    })
      .fromTo(book, { rotation: 9, y: 22 }, { rotation: 2, y: 0, duration: 1, ease: 'power2.inOut' }, 0)
      .fromTo(cover, { rotationY: 0, autoAlpha: 1 }, {
        rotationY: -166, autoAlpha: .92, duration: .83, ease: 'power2.inOut',
      }, .09)
      .to(cover, { autoAlpha: 0, duration: .11 }, .90)

    return () => { delete section.dataset.notebookScene }
  })

  return () => media.revert()
}
