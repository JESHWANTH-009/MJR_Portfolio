import { ExperienceItem, ProjectItem, SkillCategory } from '@/types/portfolio';

export const PROFILE_CONFIG = {
  name: 'MJ',
  role: 'Generative AI Engineer',
  headline: 'Engineering Intelligence. Building Experiences.',
  supportingDescription:
    "I'm MJ, a Generative AI Engineer focused on building intelligent applications, AI-powered solutions and meaningful digital experiences.",
  availability: {
    verified: false,
    label: '[PLACEHOLDER — Add verified availability status]',
  },
  about: {
    intro:
      '[PLACEHOLDER — Add MJ’s authentic professional introduction here. Describe your background in software and Generative AI engineering.]',
    journey:
      '[PLACEHOLDER — Share your Generative AI journey, what sparked your focus on LLMs, RAG, and AI agents, and how you approach engineering problems.]',
    mindset:
      '[PLACEHOLDER — Describe your problem-solving mindset: turning ambiguous AI capabilities into reliable, measurable, production-ready systems.]',
    goals:
      '[PLACEHOLDER — Add your current professional goals and the types of intelligent applications or collaborations you are excited to build.]',
  },
  links: {
    email: 'mj-placeholder@example.com',
    linkedin: 'https://linkedin.com/in/mj-placeholder',
    github: 'https://github.com/mj-placeholder',
    resumeUrl: '/resume-placeholder.pdf',
  },
  avatar: {
    modelUrl: '/models/digital-twin-sample.glb',
    isTemporarySample: true,
    notice:
      'Temporary sample 3D avatar asset. Replace /public/models/digital-twin-sample.glb with MJ’s custom GLB/GLTF model when available.',
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'generative-ai',
    name: 'Generative AI',
    summary: 'Designing end-to-end LLM-powered systems, evaluation loops, and grounded generation.',
    technologies: ['Prompt Engineering', 'Structured Outputs', 'Function Calling', 'Guardrails'],
    details:
      '[PLACEHOLDER — Confirm MJ’s specific Generative AI frameworks and production workflows.]',
  },
  {
    id: 'llms',
    name: 'LLMs',
    summary: 'Integrating frontier and open-weights language models with streaming and latency control.',
    technologies: ['OpenAI API', 'Gemini API', 'Anthropic', 'Local / Open-Weights Models'],
    details:
      '[PLACEHOLDER — Confirm the specific LLM providers and model families MJ works with.]',
  },
  {
    id: 'rag',
    name: 'Retrieval-Augmented Generation',
    summary: 'Building document ingestion, chunking, hybrid retrieval, and citation-grounded answers.',
    technologies: ['Semantic Chunking', 'Dense Retrieval', 'Metadata Filtering', 'Source Attribution'],
    details:
      '[PLACEHOLDER — Confirm MJ’s RAG indexing strategies, reranking, and evaluation metrics.]',
  },
  {
    id: 'ai-agents',
    name: 'AI Agents',
    summary: 'Multi-step reasoning, tool-use orchestration, and stateful agentic workflows.',
    technologies: ['Tool Calling', 'State Machines', 'Human-in-the-Loop', 'Routing'],
    details:
      '[PLACEHOLDER — Confirm MJ’s agent architectures and production agent use cases.]',
  },
  {
    id: 'langchain-langgraph',
    name: 'LangChain & LangGraph',
    summary: 'Composable chains, stateful graph execution, and custom runnable pipelines.',
    technologies: ['LangChain', 'LangGraph', 'LCEL', 'Callbacks & Tracing'],
    details:
      '[PLACEHOLDER — Confirm MJ’s LangChain/LangGraph modules and deployment patterns.]',
  },
  {
    id: 'embeddings-vectordb',
    name: 'Embeddings & Vector Databases',
    summary: 'High-dimensional vector indexing, similarity search, and persistent knowledge stores.',
    technologies: ['ChromaDB', 'Qdrant', 'Embedding Models', 'Cosine Similarity'],
    details:
      '[PLACEHOLDER — Confirm MJ’s preferred embedding models and vector database setups.]',
  },
  {
    id: 'python',
    name: 'Python',
    summary: 'Clean, typed asynchronous Python for AI services, data pipelines, and orchestration.',
    technologies: ['Python 3.11+', 'AsyncIO', 'Pydantic', 'Pytest'],
    details: '[PLACEHOLDER — Confirm MJ’s Python tooling and ecosystem preferences.]',
  },
  {
    id: 'backend',
    name: 'Backend Engineering',
    summary: 'Scalable API services, streaming responses, rate limiting, and secure configuration.',
    technologies: ['FastAPI', 'Uvicorn', 'SSE Streaming', 'Rate Limiting'],
    details: '[PLACEHOLDER — Confirm MJ’s backend architecture and persistence stack.]',
  },
  {
    id: 'api-development',
    name: 'API Development',
    summary: 'Contract-first REST APIs, schema validation, CORS security, and error handling.',
    technologies: ['REST APIs', 'OpenAPI / Swagger', 'Input Validation', 'CORS'],
    details: '[PLACEHOLDER — Confirm MJ’s API design and authentication standards.]',
  },
  {
    id: 'frontend',
    name: 'Frontend Engineering',
    summary: 'Interactive, accessible AI interfaces with real-time streaming and 3D visualization.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js / R3F', 'Framer Motion'],
    details: '[PLACEHOLDER — Confirm MJ’s frontend stack and UI architecture.]',
  },
  {
    id: 'cloud-deployment',
    name: 'Cloud & Deployment',
    summary: 'Shipping full-stack AI applications with environment isolation and persistent storage.',
    technologies: ['Vercel', 'Render / Railway', 'Docker', 'CI/CD'],
    details: '[PLACEHOLDER — Confirm MJ’s cloud providers and deployment workflows.]',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-rag-knowledge-engine',
    slug: 'rag-knowledge-engine',
    title: '[Placeholder Project 1] Enterprise RAG Knowledge Assistant',
    category: 'RAG Applications',
    overview:
      'Template case study: Context-grounded question answering over technical documentation and PDFs with verifiable source citations.',
    problemStatement:
      '[PLACEHOLDER — Replace with the real problem statement from MJ’s project.]',
    solution:
      '[PLACEHOLDER — Replace with MJ’s implemented solution, describing ingestion, retrieval, and generation.]',
    architectureSummary:
      'Documents flow through extraction and chunking into vector embeddings, enabling metadata-filtered retrieval and citation-backed streaming generation.',
    architectureNodes: [
      {
        id: 'ingest',
        label: 'Document Ingestion',
        role: 'Extract & Clean',
        description: 'Parses PDFs and Markdown files, normalizes whitespace, and attaches source metadata.',
        tech: ['PyPDF', 'Markdown Loader'],
      },
      {
        id: 'chunk',
        label: 'Chunking & Embeddings',
        role: 'Vectorize',
        description: 'Splits text into overlapping semantic chunks and computes dense vector embeddings.',
        tech: ['RecursiveTextSplitter', 'Embeddings API'],
      },
      {
        id: 'vectordb',
        label: 'Vector Store',
        role: 'Index & Retrieve',
        description: 'Stores embeddings in ChromaDB/Qdrant and runs top-k similarity search with metadata filters.',
        tech: ['ChromaDB', 'Qdrant'],
      },
      {
        id: 'llm',
        label: 'Grounded LLM',
        role: 'Synthesize + Cite',
        description: 'Streams answers constrained to retrieved chunks and returns inline source references.',
        tech: ['FastAPI SSE', 'LangChain'],
      },
    ],
    techStack: ['Python', 'FastAPI', 'LangChain', 'ChromaDB', 'React', 'TypeScript'],
    implementationDetails: [
      '[PLACEHOLDER — Add authentic implementation detail #1]',
      '[PLACEHOLDER — Add authentic implementation detail #2]',
    ],
    verifiedResults: [
      '[PLACEHOLDER — Add only verified metrics or outcomes supplied by MJ]',
    ],
    challengesAndSolutions: [
      {
        challenge: '[PLACEHOLDER — Real engineering challenge faced in this project]',
        resolution: '[PLACEHOLDER — How MJ solved and verified it]',
      },
    ],
    githubUrl: 'https://github.com/mj-placeholder/rag-knowledge-engine',
    liveDemoUrl: '#ai-lab',
    isPlaceholder: true,
  },
  {
    id: 'proj-agentic-workflow',
    slug: 'agentic-workflow-orchestrator',
    title: '[Placeholder Project 2] Multi-Step AI Agent Orchestrator',
    category: 'AI Agents',
    overview:
      'Template case study: Stateful tool-calling agent capable of planning, executing tools, and synthesizing structured outputs.',
    problemStatement:
      '[PLACEHOLDER — Replace with the real problem statement from MJ’s agent project.]',
    solution:
      '[PLACEHOLDER — Replace with MJ’s implemented agent workflow and tool design.]',
    architectureSummary:
      'A stateful graph routes user intent through planning, deterministic tool execution, and validation before returning a final response.',
    architectureNodes: [
      {
        id: 'router',
        label: 'Intent Router',
        role: 'Classify & Plan',
        description: 'Determines whether a request needs tool execution, retrieval, or direct synthesis.',
        tech: ['LangGraph', 'Structured Output'],
      },
      {
        id: 'tools',
        label: 'Tool Executor',
        role: 'Run Actions',
        description: 'Invokes validated external/internal tools with strict schema checks.',
        tech: ['Python', 'Pydantic'],
      },
      {
        id: 'verifier',
        label: 'Result Processor',
        role: 'Validate & Format',
        description: 'Verifies tool outputs, handles retries, and formats the final grounded response.',
        tech: ['FastAPI', 'Streaming'],
      },
    ],
    techStack: ['LangGraph', 'Python', 'FastAPI', 'React', 'Tailwind CSS'],
    implementationDetails: [
      '[PLACEHOLDER — Add authentic implementation detail #1]',
      '[PLACEHOLDER — Add authentic implementation detail #2]',
    ],
    verifiedResults: [
      '[PLACEHOLDER — Add only verified metrics or outcomes supplied by MJ]',
    ],
    challengesAndSolutions: [
      {
        challenge: '[PLACEHOLDER — Real engineering challenge faced in this project]',
        resolution: '[PLACEHOLDER — How MJ solved and verified it]',
      },
    ],
    githubUrl: 'https://github.com/mj-placeholder/agentic-orchestrator',
    liveDemoUrl: '#ai-lab',
    isPlaceholder: true,
  },
  {
    id: 'proj-doc-intelligence',
    slug: 'document-intelligence-pipeline',
    title: '[Placeholder Project 3] Document Intelligence & QA System',
    category: 'Document Intelligence',
    overview:
      'Template case study: Automated extraction, indexing, and interactive Q&A over complex multi-page documents.',
    problemStatement:
      '[PLACEHOLDER — Replace with the real problem statement from MJ’s document intelligence project.]',
    solution:
      '[PLACEHOLDER — Replace with MJ’s implemented document processing and QA pipeline.]',
    architectureSummary:
      'Uploaded files pass size/type validation, text extraction, chunk indexing, and context-windowed Q&A.',
    architectureNodes: [
      {
        id: 'validate',
        label: 'Upload & Validation',
        role: 'Security Gate',
        description: 'Enforces allowed MIME types, extensions, and max file size before processing.',
        tech: ['FastAPI', 'File Validator'],
      },
      {
        id: 'extract',
        label: 'Text Extraction',
        role: 'Parse & Clean',
        description: 'Extracts text from PDF/MD/TXT and removes boilerplate artifacts.',
        tech: ['pypdf', 'Regex Cleaner'],
      },
      {
        id: 'qa',
        label: 'Context QA Engine',
        role: 'Answer + Cite',
        description: 'Retrieves relevant passages and answers strictly from document evidence.',
        tech: ['Vector Search', 'LLM'],
      },
    ],
    techStack: ['Python', 'FastAPI', 'pypdf', 'Vector Search', 'React'],
    implementationDetails: [
      '[PLACEHOLDER — Add authentic implementation detail #1]',
      '[PLACEHOLDER — Add authentic implementation detail #2]',
    ],
    verifiedResults: [
      '[PLACEHOLDER — Add only verified metrics or outcomes supplied by MJ]',
    ],
    challengesAndSolutions: [
      {
        challenge: '[PLACEHOLDER — Real engineering challenge faced in this project]',
        resolution: '[PLACEHOLDER — How MJ solved and verified it]',
      },
    ],
    githubUrl: 'https://github.com/mj-placeholder/doc-intelligence',
    liveDemoUrl: '#ai-lab',
    isPlaceholder: true,
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'exp-1',
    type: 'employment',
    title: '[PLACEHOLDER — Role Title, e.g., Generative AI Engineer]',
    organization: '[PLACEHOLDER — Company / Studio Name]',
    period: '[PLACEHOLDER — Start Date – Present]',
    description:
      '[PLACEHOLDER — Replace with verified responsibilities, AI systems built, and engineering impact.]',
    highlights: [
      '[PLACEHOLDER — Verified achievement or system shipped]',
    ],
    isPlaceholder: true,
  },
  {
    id: 'edu-1',
    type: 'education',
    title: '[PLACEHOLDER — Degree / Program]',
    organization: '[PLACEHOLDER — University / Institution]',
    period: '[PLACEHOLDER — Graduation Year]',
    description:
      '[PLACEHOLDER — Replace with verified academic focus or coursework.]',
    highlights: ['[PLACEHOLDER — Verified academic milestone]'],
    isPlaceholder: true,
  },
  {
    id: 'cert-1',
    type: 'certification',
    title: '[PLACEHOLDER — Certification Name]',
    organization: '[PLACEHOLDER — Issuing Organization]',
    period: '[PLACEHOLDER — Year]',
    description: '[PLACEHOLDER — Replace with verified certification details.]',
    highlights: ['[PLACEHOLDER — Verified credential ID or focus area]'],
    isPlaceholder: true,
  },
];
