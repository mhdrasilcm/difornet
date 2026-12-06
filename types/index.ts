export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export type Tone = "white" | "dark";

export interface Service {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  topic: string;
  img: string;
  tone: Tone;
}

export interface Celebration {
  id: string;
  kind: string;
  title: string;
  note: string;
  text: string;
  topic: string;
  /** artwork shown on the card (public/art) */
  img: string;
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
