import { BrainCircuit, Boxes, Code2, Github, Linkedin, Route, Workflow } from 'lucide-react'
import { github, leetcode, linkedin } from './projects'

export const capabilities = [
  {
    id: 'product',
    name: 'Product management',
    kitPreview: 'Funnel analysis · Prioritization',
    icon: Boxes,
    tone: 'yellow',
    proof: 'At BlinkMoney, I use funnel drop-offs to decide what to simplify. I introduced multi-fund investing, helped add an AI chatbot and am now designing referrals and rewards.',
    skills: ['Funnel analysis', 'Feature prioritization', 'SQL', 'Excel', 'Tableau'],
  },
  {
    id: 'engineering',
    name: 'ML & AI engineering',
    kitPreview: 'Python · Explainable ML',
    icon: BrainCircuit,
    tone: 'blue',
    proof: 'I built SpendIQ to explain financial risk with SHAP and wrote the Streamlit interface for our HeartLens model.',
    skills: ['Python', 'NumPy', 'Pandas', 'Explainable ML', 'Full-stack development', 'HTML', 'MySQL', 'Git and GitHub'],
  },
  {
    id: 'automation',
    name: 'Workflow automation',
    kitPreview: 'LangGraph · LangChain',
    icon: Workflow,
    tone: 'green',
    proof: 'I built workflows for KYC document extraction, support triage and QA case generation at BlinkMoney. I’ve used LangGraph and LangChain in agent and retrieval projects.',
    skills: ['LangGraph', 'LangChain', 'OpenAI API', 'LLMs', 'RAG', 'Embeddings'],
  },
  {
    id: 'dsa',
    name: 'DSA problem solving',
    kitPreview: 'Arrays · Dynamic programming',
    icon: Route,
    tone: 'coral',
    proof: 'I solve problems in Python and compare approaches by checking edge cases, runtime and memory use.',
    skills: ['Arrays', 'Strings', 'Two pointers', 'Binary trees', 'Depth-first search', 'Dynamic programming', 'Backtracking', 'Divide and conquer', 'Complexity analysis'],
  },
] as const

export const profiles = [
  { label: 'LinkedIn', url: linkedin, icon: Linkedin },
  { label: 'GitHub', url: github, icon: Github },
  { label: 'LeetCode', url: leetcode, icon: Code2 },
] as const
