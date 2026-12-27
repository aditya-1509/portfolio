import { useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowRight, ArrowUp, ArrowUpRight, BrainCircuit, ChartNoAxesCombined,
  CircleCheck, Database, FileSearch, FileText, GitBranch, Github, Mail,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { BuildKitHero } from './BuildKit'
import { Disclosure } from './Disclosure'
import { FieldNote } from './FieldNote'
import { Navigation } from './Navigation'
import { capabilities, profiles } from './capabilities'
import portrait from './assets/images/profile.jpg'
import workIntro from './assets/selected-work-intro.mp4'
import { email, leetcode, projects } from './projects'
import { tapHaptic } from './haptics'
import { mountGalleryMotion, mountNotebookMotion, refreshScrollScenes } from './scrollMotion'

const experienceHighlights = [
  {
    id: 'conversion',
    title: 'I find where users drop off',
    summary: 'Fund selection, bank setup and confirmation',
    description: 'I look at where users leave the flow and use those drop-offs to decide which screen or step to simplify first.',
  },
  {
    id: 'chatbot',
    title: 'I helped add an AI chatbot',
    summary: 'In-app support',
    description: 'The chatbot gives users a place to ask questions inside the app while they decide what to do next.',
  },
  {
    id: 'multi-fund',
    title: 'I introduced multi-fund investing',
    summary: 'Fund selection and allocation',
    description: 'I designed how users choose more than one fund and review how their money will be split before they confirm.',
  },
  {
    id: 'rewards',
    title: 'I’m designing referrals and rewards',
    summary: 'In progress',
    description: 'I’m working out what users need to see on the referral screen to decide whether to participate, including what they can earn and how to qualify.',
  },
] as const

function CapabilityIndex() {
  return (
    <section className="skills-section section-spacing" id="skills" aria-labelledby="skills-title">
      <div className="frame">
        <div className="section-head">
          <h2 id="skills-title">Skills<span>.</span></h2>
        </div>
        <div className="skill-ledger">
          {capabilities.map(({ id, icon: Icon, name, tone, proof, skills }) => (
            <article className="skill-entry" key={id} id={id} data-tone={tone} aria-labelledby={id + '-title'} tabIndex={-1}>
              <header className="skill-heading">
                <span className="skill-key" aria-hidden="true"><Icon size={26} strokeWidth={1.8} /></span>
                <h3 id={id + '-title'}>{name}</h3>
              </header>
              <p>{proof}</p>
              <ul className="stack capability-skills" aria-label={name + ' skills'}>
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
              {id === 'dsa' && (
                <a className="skill-profile-link" href={leetcode} onClick={(event) => tapHaptic(event.nativeEvent)}>
                  140+ problems solved on LeetCode <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const diagramIcons = {
  credit: [ChartNoAxesCombined, GitBranch, FileSearch],
  heart: [Database, BrainCircuit, CircleCheck],
} satisfies Record<string, LucideIcon[]>

const projectLinkIcons = { code: Github, demo: ArrowUpRight, pdf: FileText }

function ProjectMedia({ media }: { media: (typeof projects)[number]['media'] }) {
  if (media.type === 'screenshot') {
    return (
      <div className="project-media screenshot">
        <img src={media.src} alt={media.alt} width={media.width ?? 1360} height={media.height ?? 900} loading="lazy" decoding="async" />
      </div>
    )
  }

  return (
    <div className={'project-media project-diagram diagram-' + media.theme} role="img" aria-label={'Project architecture: ' + media.steps.join(', then ')}>
      <div className="diagram-stages" aria-hidden="true">
        {media.steps.map((step, index) => {
          const Icon = diagramIcons[media.theme][index]
          return (
            <div key={step}>
              <Icon size={27} strokeWidth={1.45} />
              <span>{step}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (sectionRef.current) return mountGalleryMotion(sectionRef.current)
  }, [])

  return (
    <section className="work-section graph-paper" id="work" ref={sectionRef} aria-labelledby="projects-title">
      <div className="work-arrival" aria-hidden="true">
        <div className="work-arrival-stage">
          <div className="work-curtain work-curtain-red">
            <i /><i /><i />
          </div>
          <div className="work-curtain work-curtain-dark">
            <video className="work-arrival-video" data-src={workIntro} muted playsInline preload="none" />
          </div>
          <div className="work-arrival-heading"><span className="work-arrival-title">Selected work<span>.</span></span></div>
        </div>
      </div>
      <div className="frame section-spacing" id="projects">
        <div className="section-head">
          <h2 id="projects-title">Selected work<span>.</span></h2>
          <p>I’ve used the same approach to explain a risk score, make it easier to find care and test ideas for growing a restaurant’s breakfast orders.</p>
        </div>
        <div className="project-reel">
          {projects.map((project) => (
            <div className="project-chapter" key={project.name}>
              <div className="project-frame">
                <article className="project" id={project.name.toLowerCase().replaceAll(' ', '-')}>
                  <ProjectMedia media={project.media} />
                  <div className="project-body">
                    <p className="discipline">{project.discipline}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    {project.outcome && <p className="project-description">{project.outcome}</p>}
                    <ul className="stack" aria-label="Project topics">
                      {project.stack.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <div className="project-links">
                      {project.links.map(({ label, url, type }) => {
                        const Icon = projectLinkIcons[type]
                        return (
                          <a key={label} href={url} data-type={type} onClick={(event) => tapHaptic(event.nativeEvent)} aria-label={project.name + ' — ' + label}>
                            <Icon size={16} aria-hidden="true" /> {label}
                          </a>
                        )
                      })}
                    </div>
                  </div>
                </article>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const [expanded, setExpanded] = useState<string | null>('conversion')

  return (
    <section className="experience-section section-spacing" id="experience" aria-labelledby="experience-title">
      <div className="frame">
        <div className="section-head">
          <h2 id="experience-title">Experience<span>.</span></h2>
        </div>
        <article className="experience-panel">
          <div className="experience-role">
            <p className="role-company">BlinkMoney</p>
            <h3>Product Manager Intern</h3>
            <p className="role-duration"><span aria-hidden="true" /> April 2026–Present</p>
          </div>
          <div className="experience-content">
            <p className="experience-summary">Someone choosing a fund needs to know what they’re committing to. I lead improvements to that journey at BlinkMoney, using what I learn from drop-offs to make the steps from fund selection to confirmation clearer.</p>
            <div className="experience-ledger">
              {experienceHighlights.map(({ id, title, summary, description }) => (
                <Disclosure
                  id={'blinkmoney-' + id}
                  heading="h4"
                  key={id}
                  title={title}
                  summary={summary}
                  expanded={expanded === id}
                  onToggle={() => setExpanded(expanded === id ? null : id)}
                >
                  <p>{description}</p>
                </Disclosure>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (sectionRef.current) return mountNotebookMotion(sectionRef.current)
  }, [])

  return (
    <section className="about-section section-spacing graph-paper" id="about" ref={sectionRef} aria-labelledby="about-title">
      <div className="frame about-layout">
        <div className="about-copy">
          <h2 id="about-title">About me<span>.</span></h2>
          <p>I got used to explaining hard ideas while leading the AI Club. I ran sessions on Python, deep learning and generative AI, and mentored peers. That experience taught me to explain my reasoning and ask for feedback early.</p>
          <p>I bring that habit to my product work at BlinkMoney. When users stop partway through investing, I ask what they need to see before they commit. I weigh that against what the market already offers and what’s worth building for the business.</p>
          <p>I like following those questions into code. I built SpendIQ to show why a risk estimate changes when someone adjusts their savings or debt. I also prototype agents with LangGraph and LangChain and check the outputs of the workflows I automate.</p>
        </div>
        <div className="notebook-slot">
          <div className="field-book">
            <div className="field-book-page">
              <img src={portrait} alt="Portrait of Aditya Srivastava" width="1024" height="830" loading="lazy" decoding="async" />
              <div className="field-book-details">
                <h3>Aditya Srivastava</h3>
                <p>B.Tech. in Computer Science<br />AI specialization · 2024–2028</p>
                <p>Newton School of Technology<br />Rishihood University</p>
              </div>
            </div>
            <div className="notebook-cover" aria-hidden="true"><span>Field notes<span>.</span></span><GitBranch size={48} strokeWidth={1.2} /></div>
          </div>
          <FieldNote />
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer id="contact" className="footer" aria-labelledby="contact-title">
      <div className="frame">
        <div className="contact-layout">
          <div className="contact-intro">
            <h2 id="contact-title">Tell me what you’re building<span>.</span></h2>
            <p>I’m interested in product management and AI or ML engineering roles where I can understand the user problem and help build the answer.</p>
            <a className="action action-yellow" href={'mailto:' + email}><Mail size={17} aria-hidden="true" /> Email me <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <nav className="contact-links" aria-label="Aditya’s profiles">
            {profiles.map(({ label, url, icon: Icon }) => (
              <a key={label} href={url}><Icon size={19} aria-hidden="true" />{label}<ArrowUpRight size={16} aria-hidden="true" /></a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>Aditya Srivastava</span>
          <a href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation>
        <main
          id="main"
          tabIndex={-1}
          onTransitionEnd={(event) => {
            if (event.propertyName === 'grid-template-rows') refreshScrollScenes()
          }}
        >
          <BuildKitHero />
          <About />
          <CapabilityIndex />
          <Experience />
          <SelectedWork />
        </main>
        <Contact />
      </Navigation>
    </>
  )
}
