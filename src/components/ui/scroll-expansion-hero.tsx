import { useId, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

interface ScrollExpandMediaProps {
  mediaType?: 'image' | 'video'
  mediaSrc: string
  mediaAlt?: string
  posterSrc?: string
  bgImageSrc?: string
  title: string
  date?: string
  scrollToExpand?: string
  description?: string
  actions?: ReactNode
  children?: ReactNode
}

export default function ScrollExpandMedia({
  mediaType = 'image',
  mediaSrc,
  mediaAlt = '',
  posterSrc,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  description,
  actions,
  children,
}: ScrollExpandMediaProps) {
  const stage = useRef<HTMLDivElement>(null)
  const headingId = useId()
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'start -260px'] })
  const clipPath = useTransform(scrollYProgress, [0, 0.9], ['inset(0 0 0 54%)', 'inset(0 0 0 0%)'])
  const x = useTransform(scrollYProgress, [0, 0.9], ['21%', '5%'])

  return (
    <section id="home" aria-labelledby={headingId}>
      <div className="portrait-track page-width" ref={stage}>
        <div className="portrait-frame" data-moment="scroll-expansion">
          {bgImageSrc && <img className="portrait-backdrop" src={bgImageSrc} alt="" />}
          <motion.div className="portrait-media" style={reducedMotion ? undefined : { clipPath }}>
            <motion.div className="portrait-crop" style={reducedMotion ? undefined : { x }}>
              {mediaType === 'image' ? (
                <img src={mediaSrc} alt={mediaAlt} width={1024} height={830} fetchPriority="high" />
              ) : (
                <video src={mediaSrc} poster={posterSrc} preload="none" playsInline controls aria-label={mediaAlt || title} />
              )}
            </motion.div>
            {mediaType === 'image' && <div className="portrait-shade" aria-hidden="true" />}
          </motion.div>

          <div className="portrait-copy" data-enter>
            <h1 id={headingId}>{title}</h1>
            {date && <p className="portrait-role">{date}</p>}
            {description && <p className="portrait-description">{description}</p>}
            {actions && <div className="portrait-actions">{actions}</div>}
          </div>
          {scrollToExpand && mediaType === 'image' && (
            <span className="portrait-scroll" aria-hidden="true">{scrollToExpand}</span>
          )}
        </div>
      </div>
      {children}
    </section>
  )
}
