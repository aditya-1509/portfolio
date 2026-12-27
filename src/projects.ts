import spendiq from './assets/images/spendiq.jpg'
import mediconnect from './assets/images/mediconnect.jpg'
import ganpatiDhaba from './assets/images/ganpati-dhaba.jpg'

export const github = 'https://github.com/aditya-1509'
export const email = 'aditya.srivastava2024@nst.rishihood.edu.in'
export const leetcode = 'https://leetcode.com/u/6LHcpQmYc7/'
export const linkedin = 'https://www.linkedin.com/in/aditya-srivastava-3bb819323'

interface ProjectLink {
  label: string
  url: string
  type: 'demo' | 'code' | 'pdf'
}

interface Project {
  name: string
  discipline: string
  description: string
  outcome?: string
  stack: string[]
  links: ProjectLink[]
  media:
    | { type: 'screenshot'; src: string; alt: string; width?: number; height?: number }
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
  {
    name: 'Ganpati Dhaba',
    discipline: 'Product growth · Team case study',
    description: 'I used owner interviews and survey responses to investigate why breakfast orders lagged. The menu stayed the same all day, and morning deliveries took longer. Our team tested breakfast combos, a direct-order discount card and better placement on delivery apps.',
    outcome: 'The case study reports morning revenue of ₹1,67,300 before the changes and ₹2,15,000 afterward, across the two periods it tracked.',
    stack: ['User research', 'Growth experiments', 'Revenue analysis'],
    links: [
      {
        label: 'Read case study (PDF)',
        url: 'https://drive.google.com/file/d/1ftl7guAgKvEEf0Sc03OcrW3Sl1Dgkim_/view?usp=sharing',
        type: 'pdf',
      },
    ],
    media: {
      type: 'screenshot',
      src: ganpatiDhaba,
      alt: 'Ganpati Dhaba’s direct-order discount card alongside its featured listing on a delivery app',
      width: 1560,
      height: 1103,
    },
  },
]
