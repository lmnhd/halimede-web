export interface CompanyInfo {
  name: string;
  /** Legal line shown in every footer. The only place our own name carries "LLC". */
  legalLine: string;
  url: string;
  /** Default meta description and social preview text. */
  description: string;
  tagline: string;
  positioning: string;
  valueProposition: string;
  email: string;
  phone: string;
  location: string;
}

/** Auralvessa, the app Halimede makes. */
export interface AppFeature {
  name: string;
  eyebrow: string;
  headline: string;
  description: string;
  availability: string;
  actionLabel: string;
  url: string;
  privacyUrl: string;
  termsUrl: string;
  moments: AppMoments;
}

/** The four feature moments in the Auralvessa section. */
export interface AppMoments {
  surprise: { title: string; description: string };
  directions: { title: string; items: string[] };
  layers: { title: string; description: string; items: string[] };
  compose: { title: string; description: string };
}

/** Home page copy outside the Auralvessa section. */
export interface HomeContent {
  headline: string;
  actionLabel: string;
  about: { title: string; paragraphs: string[] };
  contact: { title: string };
}

/** The "Systems & automation" page and the links that lead to it. */
export interface SystemsContent {
  title: string;
  path: string;
  cardText: string;
  description: string;
  contact: { title: string; intro: string };
}

/**
 * A service offering. `description` is the buyer-facing promise; `detail`
 * carries the supporting technical specifics for readers who want them.
 */
export interface Service {
  name: string;
  description: string;
  detail: string;
}

export interface ProcessStep {
  step: string;
  description: string;
}

export interface Proof {
  intro: string;
  note: string;
}

export interface HalimedeData {
  company: CompanyInfo;
  home: HomeContent;
  systems: SystemsContent;
  auralvessa: AppFeature;
  services: Service[];
  process: ProcessStep[];
  proof: Proof;
}
