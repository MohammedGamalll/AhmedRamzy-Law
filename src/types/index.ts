export type NavItem = {
  id: string;
  label: string;
  footerLabel?: string;
};

export type TeamMember = {
  id: string;
  name: string;
  title: string;
  specialization?: string;
  bio?: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  featured?: boolean;
};

export type ServiceDetails = {
  overview: string;
  scope: string[];
  matters: string[];
  assistance: string[];
};

export type LegalService = {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  confirmed: boolean;
  details: ServiceDetails;
};

export type Advantage = {
  id: string;
  title: string;
  description: string;
  icon: "book" | "lock" | "message" | "layers" | "user" | "bell";
};

export type ProcessStep = {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: "send" | "files" | "messages" | "route" | "clipboard";
};
