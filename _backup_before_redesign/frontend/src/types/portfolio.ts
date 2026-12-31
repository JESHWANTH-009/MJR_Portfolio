export type TwinMode = 'explore' | 'project' | 'ask';

export type TwinState =
  | 'idle'
  | 'greeting'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'explaining'
  | 'transitioning';

export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  description: string;
  tech: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category:
    | 'AI Chatbots'
    | 'RAG Applications'
    | 'AI Agents'
    | 'Document Intelligence'
    | 'LLM-Powered Products'
    | 'Intelligent Automation'
    | 'Full-Stack AI Applications';
  overview: string;
  problemStatement: string;
  solution: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  techStack: string[];
  implementationDetails: string[];
  verifiedResults: string[];
  challengesAndSolutions: { challenge: string; resolution: string }[];
  githubUrl: string;
  liveDemoUrl: string;
  isPlaceholder?: boolean;
}

export interface SkillCategory {
  id: string;
  name: string;
  summary: string;
  technologies: string[];
  details: string;
}

export interface ExperienceItem {
  id: string;
  type: 'employment' | 'education' | 'certification' | 'milestone';
  title: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface CitationSource {
  source: string;
  section?: string;
  project_id?: string;
  snippet?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: CitationSource[];
  timestamp: string;
  isError?: boolean;
}
