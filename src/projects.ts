interface Project {
  title: string
  description: string
  repositories: readonly (readonly [label: string, repository: string])[]
  demo?: string
}

export const mlProjects: Project[] = [
  {
    title: 'HeartLens',
    description: 'A heart disease prediction research project using the UCI dataset. The Streamlit app pairs model results with a plain-language explanation of the underlying data.',
    repositories: [['Streamlit app', 'heartlens'], ['ML capstone', 'AML_Capstone_Project'], ['Phase 1', 'mk_sem5_project']],
  },
  {
    title: 'Agentic credit risk',
    description: 'A credit-risk prototype that combines a default prediction model with LangGraph and retrieval over lending and model-risk documents.',
    repositories: [['Agentic capstone', 'agentic_genai_capstone_main-'], ['Modular prototype', 'gen_Ai_new_capstone'], ['Original model', 'gen_ai_capstone']],
  },
  {
    title: 'Patient attendance',
    description: 'A Streamlit console for exploring patient appointment attendance with a trained prediction model.',
    repositories: [['Source code', 'genAi_capstone_4']],
  },
  {
    title: 'Customer churn',
    description: 'A notebook that explores customer data and trains models to predict which customers may leave.',
    repositories: [['Prediction notebook', 'Customer_Churn_Prediction_Model']],
  },
  {
    title: 'Plant health detection',
    description: 'A notebook-based image classification project for plant health, with a separate capstone presentation.',
    repositories: [['Model notebook', 'Plant_health_detection'], ['Capstone site', 'Capstone-Project']],
  },
  {
    title: 'Stock prediction',
    description: 'A published notebook exploring stock-price prediction.',
    repositories: [['Notebook export', 'StockPrediction']],
    demo: 'https://stock-prediction-tau-gules.vercel.app/',
  },
  {
    title: 'Data science pipeline scaffold',
    description: 'An early Python scaffold for organizing configuration, experiments, and reusable pipeline code.',
    repositories: [['Source code', 'dataScience']],
  },
  {
    title: 'Document Q&A',
    description: 'A Streamlit prototype for asking follow-up questions about a PDF using LangChain, Chroma, and Hugging Face embeddings.',
    repositories: [['RAG prototype', 'rag']],
  },
  {
    title: 'BrainVault',
    description: 'A parliamentary bill tracker with a browseable list of bills from PRS India.',
    repositories: [['Source code', 'BrainVault']],
    demo: 'https://brain-vault-mauve.vercel.app/',
  },
  {
    title: 'Math & search assistant',
    description: 'A Streamlit assistant that uses a language model with calculator and Wikipedia tools.',
    repositories: [['Source code', 'Maths']],
  },
  {
    title: 'Legal document summarizer',
    description: 'A Pydantic AI and MCP experiment that retrieves and summarizes a public legal document.',
    repositories: [['Agent prototype', 'ai-agent-']],
  },
]
