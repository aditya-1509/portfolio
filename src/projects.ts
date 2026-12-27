import spendiq from './assets/images/spendiq.jpg'
import mediconnect from './assets/images/mediconnect.jpg'

export const github = 'https://github.com/aditya-1509'
export const email = 'aditya.srivastava2024@nst.rishihood.edu.in'
export const leetcode = 'https://leetcode.com/u/6LHcpQmYc7/'
export const linkedin = 'https://www.linkedin.com/in/aditya-srivastava-3bb819323'

interface ProjectLink {
  label: string
  url: string
  type: 'demo' | 'code'
}

interface Project {
  name: string
  discipline: string
  description: string
  stack: string[]
  links: ProjectLink[]
  media:
    | { type: 'screenshot'; src: string; alt: string }
    | { type: 'diagram'; theme: 'credit' | 'heart'; steps: [string, string, string] }
}

export const projects: Project[] = [
  {
    name: 'SpendIQ',
    discipline: 'Explainable ML',
    description: 'I built SpendIQ so people can see what drives a financial distress estimate and try out how it changes when they adjust savings or debt.',
    stack: ['CatBoost', 'SHAP', 'FastAPI'],
    links: [
      { label: 'Live demo', url: 'https://financial-distress-predictor.vercel.app/', type: 'demo' },
      { label: 'Source code', url: github + '/financial-distress-predictor', type: 'code' },
    ],
    media: { type: 'screenshot', src: spendiq, alt: 'SpendIQ dashboard landing page showing its financial risk and scenario tools' },
  },
  {
    name: 'Agentic Credit Risk',
    discipline: 'AI agents · Team capstone',
    description: 'Our lending prototype pairs a default-risk model with a LangGraph agent that retrieves lending documents. I set up the team’s development container.',
    stack: ['LangGraph', 'RAG', 'Streamlit'],
    links: [
      { label: 'Source code', url: github + '/agentic_genai_capstone_main-', type: 'code' },
    ],
    media: { type: 'diagram', theme: 'credit', steps: ['Risk model', 'LangGraph', 'Lending docs'] },
  },
  {
    name: 'HeartLens',
    discipline: 'Applied ML · Team capstone',
    description: 'I built the Streamlit interface for our classifier so users could explore the dataset and run the model from the same screen.',
    stack: ['Python', 'scikit-learn', 'Streamlit'],
    links: [
      { label: 'Source code', url: github + '/AML_Capstone_Project', type: 'code' },
    ],
    media: { type: 'diagram', theme: 'heart', steps: ['UCI dataset', 'Classifier', 'Streamlit UI'] },
  },
  {
    name: 'MediConnect',
    discipline: 'Full-stack development',
    description: 'I worked on MediConnect, a healthcare app where people can find a doctor, book an appointment and look up medicines in one place.',
    stack: ['React', 'Express', 'MongoDB'],
    links: [
      { label: 'Live demo', url: 'https://mediconnect-nine-dusky.vercel.app/', type: 'demo' },
      { label: 'Source code', url: github + '/Mediconnect', type: 'code' },
    ],
    media: { type: 'screenshot', src: mediconnect, alt: 'MediConnect homepage with navigation for finding doctors and medicines' },
  },
]
