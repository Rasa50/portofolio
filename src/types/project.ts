export type MediaKind = "mobile" | "web";

export interface ProjectMedia {
  kind: MediaKind;
  src: string;
  alt: string;
  caption?: string;
}

export interface Feature {
  title: string;
  detail: string;
}

export interface Challenge {
  title: string;
  challenge: string;
  approach: string;
  solution: string;
}

export interface ArchitectureStep {
  label: string;
  detail?: string;
}

export interface Architecture {
  summary: string;
  flow: ArchitectureStep[];
  realtime?: {
    title: string;
    flow: ArchitectureStep[];
  };
  notes?: string[];
}

export interface TechGroup {
  label: string;
  items: string[];
}

export interface ProjectLinks {
  demo?: string;
  github?: string;
  video?: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  description: string;
  overview: string[];
  problem: string[];
  build: Feature[];
  architecture: Architecture;
  challenges: Challenge[];
  solutions: string[];
  contribution: string[];
  techStack: TechGroup[];
  tags: string[];
  preview: ProjectMedia;
  screenshots: ProjectMedia[];
  links: ProjectLinks;
  showVideo?: boolean;
  featured: boolean;
  order: number;
}
