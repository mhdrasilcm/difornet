export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export interface Service {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  topic: string;
}

export interface Celebration {
  id: string;
  kind: string;
  title: string;
  note: string;
  text: string;
  /** flat brand colour field for the card */
  tone: "yellow" | "green" | "white" | "red" | "dark";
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
