export interface CompanyInfo {
  name: string;
  tagline: string;
  positioning: string;
  valueProposition: string;
  email: string;
  phone: string;
  location: string;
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
  services: Service[];
  process: ProcessStep[];
  proof: Proof;
}
