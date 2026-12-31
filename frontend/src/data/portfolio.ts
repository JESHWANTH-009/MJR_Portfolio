/**
 * ALL SITE CONTENT LIVES HERE.
 * Empty strings hide the matching button or section, so nothing unfinished is shown.
 * Run `npm run check` to list what is still missing.
 */
import type { Fact, Project, SkillGroup, TimelineEntry } from '../types/portfolio';

export const PROFILE = {
  name: 'MJ',
  role: 'Generative AI Engineer',
  headline: 'I build AI that answers from evidence.',
  intro:
    'I’m MJ, a generative AI engineer working on retrieval, agents and the products around them. This is a live map of what I do. Ask it something.',
  about: [
    'I’m a generative AI engineer focused on building intelligent applications people can rely on.',
    'My interest is the part between a promising model and a dependable product: finding the right evidence, showing where an answer came from, and saying so when there isn’t one.',
  ],
  /** e.g. 'Open to full-time roles'. Only set this when it is true. */
  availability: '',
  /** Put the file in frontend/public, then set the path, e.g. '/photo.jpg'. */
  photo: '',
  email: '',
  linkedin: '',
  github: '',
  /** e.g. '/resume.pdf' */
  resume: '',
};

export const SKILLS: SkillGroup[] = [
  {
    id: 'ai',
    name: 'AI and language models',
    summary: 'Grounded answers, tool use and output you can check.',
    skills: ['Retrieval-augmented generation', 'AI agents', 'LangChain', 'LangGraph', 'Prompt design', 'Structured outputs', 'OpenAI', 'Gemini', 'Anthropic'],
  },
  {
    id: 'backend',
    name: 'Backend and data',
    summary: 'Typed, tested services that stream.',
    skills: ['Python', 'FastAPI', 'Pydantic', 'ChromaDB', 'Qdrant', 'REST APIs', 'Pytest'],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    summary: 'Interfaces that make model behaviour visible.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'WebGL'],
  },
  {
    id: 'cloud',
    name: 'Cloud and delivery',
    summary: 'Small, reproducible deployments.',
    skills: ['Docker', 'CI/CD', 'Cloudflare', 'Vercel', 'Render'],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: 'ask-this-portfolio',
    title: 'Ask this portfolio',
    summary: 'The map at the top of this page: a question-answering system over my own work that shows which facts each answer came from.',
    problem:
      'Portfolios make visitors hunt for what they need, and chatbots bolted onto them tend to invent answers.',
    approach:
      'Every answer starts with retrieval over a small set of facts about my work. The matching facts are shown beside the answer and light up on the map, so a visitor can check the source. If nothing matches, it says so.',
    stages: [
      { name: 'Facts', detail: 'Skills, projects and contact details are written once and shared by the page, the map and the assistant.', tech: ['TypeScript'] },
      { name: 'Match', detail: 'The question and each fact become weighted word vectors, compared by cosine similarity in the browser.', tech: ['TF-IDF', 'Cosine similarity'] },
      { name: 'Show', detail: 'The question enters the 3D map and links to its closest facts. The renderer is written directly in WebGL.', tech: ['WebGL 2', 'GLSL'] },
      { name: 'Answer', detail: 'The best match is returned as written. With a language model connected, a small serverless function rewords the matched facts without exposing the key.', tech: ['Cloudflare Functions', 'Gemini'] },
    ],
    stack: ['TypeScript', 'React', 'WebGL 2', 'Cloudflare Functions'],
    results: [],
    visual: 'retrieval',
    githubUrl: '',
    demoUrl: '',
  },
  {
    slug: 'agent-orchestrator',
    title: 'Agent orchestrator',
    summary: 'Sample text. Say what your agent project does and who uses it.',
    problem: 'Sample text. Describe the task that was slow, manual or unreliable before.',
    approach: 'Sample text. Describe how the agent plans, which tools it can call and how results are checked.',
    stages: [
      { name: 'Plan', detail: 'Decide whether the request needs a tool, a lookup or a direct answer.', tech: ['LangGraph'] },
      { name: 'Act', detail: 'Call tools with validated inputs.', tech: ['Python', 'Pydantic'] },
      { name: 'Check', detail: 'Verify the result, and go back to planning if it fails.', tech: ['FastAPI'] },
    ],
    stack: ['LangGraph', 'Python', 'FastAPI'],
    results: [],
    visual: 'agent',
    githubUrl: '',
    demoUrl: '',
    draft: true,
  },
  {
    slug: 'document-intelligence',
    title: 'Document intelligence',
    summary: 'Sample text. Say which documents it reads and what people get out of them.',
    problem: 'Sample text. Describe what was hard about working with these documents.',
    approach: 'Sample text. Describe extraction, indexing and how answers point back to the page.',
    stages: [
      { name: 'Validate', detail: 'Check file type and size before anything is parsed.', tech: ['FastAPI'] },
      { name: 'Extract', detail: 'Pull text out of PDF, Markdown and plain text files.', tech: ['pypdf'] },
      { name: 'Answer', detail: 'Find the relevant passages and answer from them.', tech: ['Vector search'] },
    ],
    stack: ['Python', 'FastAPI', 'pypdf'],
    results: [],
    visual: 'document',
    githubUrl: '',
    demoUrl: '',
    draft: true,
  },
];

export const TIMELINE: TimelineEntry[] = [
  { kind: 'Work', title: 'Your role', organization: 'Company', period: 'Start to present', description: 'Sample text. What you built, and what changed because of it.', draft: true },
  { kind: 'Education', title: 'Your degree', organization: 'University', period: 'Year', description: 'Sample text. Your focus, or one piece of work worth mentioning.', draft: true },
  { kind: 'Certification', title: 'Your certification', organization: 'Issuer', period: 'Year', description: 'Sample text. What it covers.', draft: true },
];

const contactLines = [
  PROFILE.email && `Email me at ${PROFILE.email}.`,
  PROFILE.linkedin && `LinkedIn: ${PROFILE.linkedin}.`,
  PROFILE.github && `GitHub: ${PROFILE.github}.`,
].filter(Boolean);

/** What the assistant knows. Drafts are never included. */
export const FACTS: Fact[] = [
  { id: 'who', label: 'About me', group: 'ai', text: PROFILE.about.join(' '), keywords: 'who is mj you yourself background introduction summary person engineer about' },
  { id: 'rag', label: 'Retrieval', group: 'ai', text: 'I work on retrieval-augmented generation: splitting documents into passages, finding the ones that match a question, and having the model answer from them with its sources attached.', keywords: 'rag retrieval augmented generation search documents citations sources grounded hallucination chunking' },
  { id: 'agents', label: 'Agents', group: 'ai', text: 'I design agents as explicit state machines, using LangGraph. Each step can call a tool with validated inputs, and a person can step in where it matters.', keywords: 'agent agents langgraph tools tool calling workflow planning automation human in the loop' },
  { id: 'llm', label: 'Language models', group: 'ai', text: 'I work with models from OpenAI, Google and Anthropic, as well as open-weight models, usually through LangChain or the provider’s own API.', keywords: 'llm model models openai gemini anthropic claude gpt langchain open weights provider' },
  { id: 'prompts', label: 'Structured outputs', group: 'ai', text: 'I use careful prompt design, function calling and structured outputs so that the rest of a system can depend on what a model returns.', keywords: 'prompt prompting engineering structured output json function guardrails reliable' },
  { id: 'python', label: 'Python', group: 'backend', text: 'Python is my main backend language: typed, asynchronous code with Pydantic for validation and Pytest for tests.', keywords: 'python language programming asyncio pydantic pytest typed testing technologies stack' },
  { id: 'api', label: 'APIs', group: 'backend', text: 'I build APIs with FastAPI, including streaming responses, input validation and rate limiting.', keywords: 'api apis fastapi backend rest streaming server rate limiting validation endpoint' },
  { id: 'vectors', label: 'Vector search', group: 'backend', text: 'I use ChromaDB and Qdrant to store embeddings and run similarity search with metadata filters.', keywords: 'vector database embeddings chromadb chroma qdrant similarity semantic index store' },
  { id: 'react', label: 'React', group: 'frontend', text: 'On the frontend I use React, TypeScript and Tailwind CSS.', keywords: 'react typescript tailwind frontend front end ui interface web technologies stack' },
  { id: 'webgl', label: 'WebGL', group: 'frontend', text: 'I use WebGL when a picture explains something better than text. The map you are looking at is one example.', keywords: 'webgl 3d graphics visualisation visualization shader three map animation' },
  { id: 'deploy', label: 'Deployment', group: 'cloud', text: 'I package services with Docker, ship through CI/CD, and deploy to Cloudflare, Vercel or Render.', keywords: 'deploy deployment docker cloud ci cd cloudflare vercel render hosting devops production' },
  ...PROJECTS.filter((p) => !p.draft).map(
    (p): Fact => ({
      id: `project-${p.slug}`,
      label: p.title,
      group: p.visual === 'document' ? 'backend' : 'ai',
      text: `${p.title}: ${p.summary} ${p.approach} Built with ${p.stack.join(', ')}.`,
      keywords: `project projects built work portfolio case study example ${p.stages.map((s) => s.name).join(' ')}`,
    }),
  ),
  ...TIMELINE.filter((t) => !t.draft).map(
    (t, i): Fact => ({
      id: `timeline-${i}`,
      label: t.organization,
      group: 'cloud',
      text: `${t.title}, ${t.organization} (${t.period}). ${t.description}`,
      keywords: `${t.kind} experience job career history education study degree certification`,
    }),
  ),
  {
    id: 'contact',
    label: 'Contact',
    group: 'cloud',
    text: `${PROFILE.availability ? `${PROFILE.availability}. ` : ''}${contactLines.length ? contactLines.join(' ') : 'Use the contact form at the bottom of this page.'}`,
    keywords: 'contact email hire hiring reach talk message linkedin github available availability role job freelance',
  },
];
