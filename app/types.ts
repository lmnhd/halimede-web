export interface PersonalInfo {
  name: string;
  company: string;
  title: string;
  positioning: string;
  valueProposition: string;
  availability: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  companyLinkedin: string;
  upwork: string;
}

export interface About {
  title: string;
  paragraphs: string[];
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  technologies?: string[];
  projects?: string[];
}

export interface Education {
  school: string;
  period: string;
  degree: string;
  status?: string;
}

/**
 * Service-oriented capability group. Technologies are listed beneath the
 * capability as supporting proof, not as the headline.
 */
export interface CapabilityGroup {
  name: string;
  description: string;
  technologies: string[];
}

/**
 * Delivery state of a project. Kept as a closed union so a project can never
 * be presented as production without evidence.
 */
export type ProjectStatus =
  | "Production"
  | "Active development"
  | "Proof of concept"
  | "Prototype";

/**
 * A featured project rendered as a compact case study. `context`/`challenge`/
 * `built`/`role` carry the narrative; `evidence` lists concrete capabilities
 * verifiable in the source repository.
 */
export interface FeaturedProject {
  slug: string;
  title: string;
  businessContext: string;
  summary: string;
  challenge: string;
  role: string;
  status: ProjectStatus;
  statusNote?: string;
  year: string;
  built: string[];
  evidence: string[];
  technologies: string[];
  channels?: string[];
  liveUrl?: string;
  /** Button text for `liveUrl` when it is not a demo. */
  liveUrlLabel?: string;
  liveUrlNote?: string;
  repositoryUrl?: string;
  image?: string;
  imageAlt?: string;
}

/**
 * Earlier or experimental work. Deliberately lighter than FeaturedProject so
 * these stay visually secondary.
 */
export interface EarlierProject {
  slug: string;
  title: string;
  summary: string;
  status: ProjectStatus;
  year: string;
  technologies: string[];
  liveUrl?: string;
  repositoryUrl?: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  about: About;
  /** Halimede's own apps. Shown on /orange only; /systems is for earlier work. */
  appProjects: FeaturedProject[];
  featuredProjects: FeaturedProject[];
  dataOperationsProjects: FeaturedProject[];
  capabilities: CapabilityGroup[];
  experience: Experience[];
  earlierProjects: EarlierProject[];
  education: Education[];
}
