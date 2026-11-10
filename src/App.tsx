import { ArrowDown, ArrowUpRight, ChevronDown, Github, Linkedin, Mail, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero'
import { WorkPageHero } from '@/components/ui/work-page-hero'
import { mlProjects } from '@/projects'
import portrait from '@/assets/images/profile.jpg'
import spendiq from '@/assets/images/spendiq.jpg'
import mediconnect from '@/assets/images/mediconnect.jpg'
import fastapi from '@/assets/images/cert-fastapi.png'
import genai from '@/assets/images/cert-genai.png'

const github = 'https://github.com/aditya-1509'
const email = 'aditya.srivastava2024@nst.rishihood.edu.in'
const linkedin = 'https://www.linkedin.com/in/aditya-srivastava-3bb819323'
const caseStudy = 'https://drive.google.com/file/d/1ftl7guAgKvEEf0Sc03OcrW3Sl1Dgkim_/view?usp=sharing'

const blinkHighlights = [
  ['Onboarding & first SIP', 'Mapped the funnel in Google Analytics from acquisition to first SIP. Used the drop-off points to prioritize tests and build CleverTap and WhatsApp journeys for KYC, bank linking, and UPI AutoPay.'],
  ['PAN verification', 'Evaluated Setu and Decentro for automated PAN checks, weighing verification depth, user friction, error handling, and integration effort.'],
  ['AI output validation', 'Designed checks for recurring transaction classifications using merchant identity, timing, and amount similarity before those classifications informed recommendations.'],
  ['AI workflows & release QA', 'Built LLM workflows for KYC document extraction, support triage, anomaly flagging, and QA case generation. Maintained API, integration, and regression tests in CI/CD.'],
] as const

const blinkAdditional = [
  ['Transaction notifications', 'Built event-driven notifications for mutual funds, KYC, and loans, with multichannel delivery, retries, and tracking.'],
  ['Rewards', 'Developed earning and redemption logic and user tiers. Proposed a single coin wallet with cashback and draw entries tied to onboarding milestones.'],
  ['Marketing automation', 'Built a framework using ChatGPT and Claude to generate campaign briefs and creative variants. Connected Google Ads and Meta analytics to internal workflows.'],
] as const

const skills = [
  ['Product', 'Requirements, prioritization, funnel analysis, experimentation, segmentation, vendor evaluation'],
  ['AI execution', 'LLM workflows, output validation, workflow automation, Claude API, ChatGPT, LangGraph'],
  ['Operations', 'Google Analytics, CleverTap, WhatsApp journeys, Google Ads, Meta Ads, API testing, CI/CD'],
] as const

function ExternalLink({ href, children, icon: Icon = ArrowUpRight }: {
  href: string
  children: ReactNode
  icon?: LucideIcon
}) {
  return (
    <a className="text-link" href={href}>
      {children} <Icon size={17} aria-hidden="true" />
    </a>
  )
}

function Experience() {
  return (
    <section id="experience" className="page-width section-block" aria-labelledby="experience-title">
      <div className="section-intro">
        <h2 id="experience-title">Experience</h2>
        <p>Fintech product decisions, AI workflows, and team leadership.</p>
      </div>
      <article className="experience">
        <div className="experience-role">
          <h3>BlinkMoney</h3>
          <p className="role-name">Founder’s Office<br />Tech and Product Intern</p>
          <p className="meta">Apr–Sep 2026 <span aria-hidden="true">·</span> Remote</p>
        </div>
        <div>
          <p className="experience-summary">I worked on retail investment onboarding, evaluated verification vendors, and built AI workflows for fintech operations.</p>
          <dl className="experience-grid">
            {blinkHighlights.map(([name, summary]) => (
              <div key={name}><dt>{name}</dt><dd>{summary}</dd></div>
            ))}
          </dl>
          <details className="disclosure">
            <summary>More BlinkMoney work <ChevronDown size={18} aria-hidden="true" /></summary>
            <dl className="experience-grid">
              {blinkAdditional.map(([name, summary]) => (
                <div key={name}><dt>{name}</dt><dd>{summary}</dd></div>
              ))}
            </dl>
          </details>
        </div>
      </article>
      <article className="leadership">
        <div>
          <h3>AI Club</h3>
          <p className="meta">Vice President</p>
        </div>
        <p>Led sessions on deep learning and generative AI, and mentored peers building AI systems.</p>
      </article>
    </section>
  )
}

function Work() {
  return (
    <WorkPageHero topWord="Selected" bottomWord="work" imageSrc={spendiq}
      imageAlt="SpendIQ financial intelligence dashboard landing page" clocks={[{ tz: 'Asia/Kolkata', label: 'India' }]}>
      <article className="project-feature">
        <div>
          <p className="meta">Explainable machine learning <span aria-hidden="true">·</span> Dec 2025</p>
          <h3>SpendIQ</h3>
        </div>
        <div>
          <p>How might someone understand their risk of financial distress before deciding what to do? I built a dashboard that uses CatBoost to estimate risk, SHAP to explain the result, and a what-if simulator to compare changes in savings and debt.</p>
          <div className="project-links">
            <ExternalLink href="https://financial-distress-predictor.vercel.app/">Open SpendIQ</ExternalLink>
            <ExternalLink href={github + '/financial-distress-predictor'} icon={Github}>Source code</ExternalLink>
          </div>
        </div>
      </article>
      <div className="project-pair">
        <article className="project-tile project-tile--case" id="casestudy">
          <p className="meta">Product growth case study</p>
          <h3>Ganpati Dhaba</h3>
          <p>I studied how customers ordered breakfast, identified gaps around speed and healthier options, and proposed early-bird combos and clearer delivery listings.</p>
          <ExternalLink href={caseStudy}>Read the case study</ExternalLink>
        </article>
        <article className="project-tile project-tile--app">
          <img src={mediconnect} width={1360} height={900} loading="lazy" alt="MediConnect homepage and search interface" />
          <div>
            <h3>MediConnect</h3>
            <p>Full-stack healthcare app for appointment scheduling and medicine discovery.</p>
            <div className="project-links">
              <ExternalLink href="https://mediconnect-nine-dusky.vercel.app/">Open app</ExternalLink>
              <ExternalLink href={github + '/Mediconnect'} icon={Github}>Source code</ExternalLink>
            </div>
          </div>
        </article>
      </div>
    </WorkPageHero>
  )
}

function ProjectArchive() {
  return (
    <section id="ml-projects" className="page-width section-block" aria-labelledby="archive-title">
      <div className="section-intro">
        <h2 id="archive-title">AI &amp; ML projects</h2>
        <p>Models, notebooks, and AI prototypes. Related versions are grouped together.</p>
      </div>
      <ul className="archive-list">
        {mlProjects.map(({ title, description, repositories, demo }) => (
          <li key={title}>
            <h3>{title}</h3>
            <div>
              <p>{description}</p>
              <div className="project-links">
                {repositories.map(([label, repository]) => (
                  <ExternalLink key={repository} href={github + '/' + repository} icon={Github}>{label}</ExternalLink>
                ))}
                {demo && <ExternalLink href={demo}>Open demo</ExternalLink>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="page-width section-block about-layout">
        <div>
          <h2 id="about-title">About me</h2>
          <p>I’m studying computer science with a specialization in artificial intelligence at Newton School of Technology, Rishihood University.</p>
          <p className="meta">B.Tech. <span aria-hidden="true">·</span> 2024–2028</p>
        </div>
        <div>
          <h3 id="skills">Skills</h3>
          <dl className="skill-list">
            {skills.map(([name, summary]) => (
              <div key={name}><dt>{name}</dt><dd>{summary}</dd></div>
            ))}
          </dl>
          <h3 id="certifications">Certifications</h3>
          <div className="certificates">
            <a href="https://drive.google.com/file/d/1JSCH3jZ2Qa3_-LS6kgdU9TD9o3HhZQ0N/view">
              <img src={genai} alt="" loading="lazy" width={1024} height={749} />
              <span>Generative AI <small>Udemy · Jun 2025</small></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a href="https://drive.google.com/file/d/1_z6EIGkbAk96p1m7pH60JR2FYrKYnErz/view">
              <img src={fastapi} alt="" loading="lazy" width={1024} height={865} />
              <span>FastAPI for ML <small>CampusX · Oct 2025</small></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="page-width site-header">
        <a href="#home" className="brand">
          <img src="/mark.svg" alt="" width={38} height={38} />
          <span>Aditya Srivastava</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#experience">Experience</a>
          <a href="#projects">Work</a>
          <a href="#ml-projects">AI &amp; ML</a>

          <a href="#about">About</a>
        </nav>
        <a className="header-contact" href="#contact">Contact <ArrowUpRight size={16} aria-hidden="true" /></a>
      </header>
      <main id="main" tabIndex={-1}>
        <ScrollExpandMedia
          mediaSrc={portrait}
          mediaAlt="Portrait of Aditya Srivastava"
          title="Aditya Srivastava"
          date="AI product management & fintech"
          description="I use funnel data to make product decisions and build AI workflows that can be tested before release."
          scrollToExpand="Scroll to explore"
          actions={<>
            <a className="primary-action" href="#experience">Explore my experience <ArrowDown size={18} aria-hidden="true" /></a>
            <a className="hero-secondary" href="#projects">View projects</a>
          </>}
        />
        <Experience />
        <Work />
        <ProjectArchive />
        <About />
      </main>
      <footer id="contact" className="site-footer">
        <div className="page-width footer-layout">
          <div>
            <h2>Get in touch</h2>
            <a className="primary-action" href={'mailto:' + email}>Email me <Mail size={18} aria-hidden="true" /></a>
          </div>
          <div className="footer-socials">
            <ExternalLink href={linkedin} icon={Linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={github} icon={Github}>GitHub</ExternalLink>
            <ExternalLink href="https://leetcode.com/u/aditya_1509/">LeetCode</ExternalLink>
            <a className="text-link" href="tel:+918707226147">+91 87072 26147</a>
          </div>
        </div>
      </footer>
    </>
  )
}
