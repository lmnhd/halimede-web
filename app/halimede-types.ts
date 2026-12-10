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
  auralvessa: AppFeature;
  services: Service[];
  process: ProcessStep[];
  proof: Proof;
}
