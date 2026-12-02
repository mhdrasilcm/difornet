export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export interface Service {
  id: string;
  index: string;
  icon: string;
  title: string;
  description: string;
  deliverables: string[];
  topic: string;
}

export interface Occasion {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  features: string[];
  topic: string;
}

export interface Step {
  index: string;
  title: string;
  text: string;
}

export interface Work {
  id: string;
  year: string;
  category: string;
  title: string;
  description: string;
  outcome: string;
  tags: string[];
  imageUrl?: string;
  liveUrl?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export type FormStatus = "idle" | "loading" | "success" | "error";

export interface FieldErrors {
  name?: string;
  contact?: string;
  message?: string;
  email?: string;
}
