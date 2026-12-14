export interface CmsImage {
  url: string;
  alt: string;
  caption?: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export type ProjectCategory =
  | "Social Inclusivity"
  | "Corporate Inclusivity"
  | "Gender Inclusivity";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Social Inclusivity",
  "Corporate Inclusivity",
  "Gender Inclusivity",
];

export interface ImpactMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  client?: string;
  category?: ProjectCategory;
  summary: string;
  mainImage?: CmsImage;
  gallery?: CmsImage[];
  body: string;
  impactMetrics?: ImpactMetric[];
  createdAt: string;
  updatedAt: string;
}

export type ProjectInput = Omit<Project, "id" | "createdAt" | "updatedAt">;

export interface News {
  id: string;
  title: string;
  publishedAt: string;
  excerpt: string;
  tags?: string[];
  mainImage?: CmsImage;
  gallery?: CmsImage[];
  body: string;
  createdAt: string;
  updatedAt: string;
}

export type NewsInput = Omit<News, "id" | "createdAt" | "updatedAt">;

export interface ValueItem {
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  speciality?: string;
  bio: string;
  photo?: CmsImage;
  featured?: boolean;
  qualifications?: string[];
  beyondProjects?: string;
}

export interface ImpactStory {
  title: string;
  body: string;
}

export interface AboutPage {
  heading: string;
  intro: string;
  heroImage?: CmsImage;
  philosophyQuote?: string;
  philosophyAttribution?: string;
  story?: string;
  mission: string;
  vision: string;
  values: ValueItem[];
  foundationalPrinciples?: string[];
  impactStories?: ImpactStory[];
  team: TeamMember[];
  updatedAt: string;
}

export type AboutPageInput = Omit<AboutPage, "updatedAt">;

export interface PrincipleItem {
  title: string;
  body: string;
}

export interface ExpertiseService {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PartnerItem {
  name: string;
  url?: string;
  logo?: CmsImage;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  org: string;
  project: string;
  location: string;
}

export interface StatItem {
  end: number;
  suffix: string;
  label: string;
  caption: string;
}

export interface ThemeBlock {
  title: string;
  body: string;
  primaryCta?: CtaLink;
  secondaryCta?: CtaLink;
}

export interface HomePage {
  heroLine1: string;
  heroLine2: string;
  heroConjunction: string;
  heroLine3: string;
  heroLine4: string;
  heroPlateCaption: string;
  heroImage?: CmsImage;
  heroPrimaryCta?: CtaLink;
  heroSecondaryCta?: CtaLink;
  trustBarLabel: string;
  trustBarSectors: string[];
  aboutHeading: string;
  aboutBody1: string;
  aboutBody2: string;
  aboutQuote: string;
  aboutPreviewImage?: CmsImage;
  aboutPrinciples: PrincipleItem[];
  themeBlocks?: ThemeBlock[];
  expertiseHeading: string;
  expertiseServices: ExpertiseService[];
  testimonials: TestimonialItem[];
  bannerHeadline1: string;
  bannerHeadline2: string;
  bannerQuote: string;
  bannerQuoteAttribution: string;
  stats: StatItem[];
  faqs: FaqItem[];
  partners: PartnerItem[];
  contactAddress: string;
  contactEmail: string;
  contactPhone: string;
  contactPhoneSecondary?: string;
  socialTwitterUrl?: string;
  socialInstagramUrl?: string;
  socialFacebookUrl?: string;
  socialLinkedInUrl?: string;
  updatedAt: string;
}

export type HomePageInput = Omit<HomePage, "updatedAt">;

/** One card on the services overview, built from a service document. */
export interface ServicesPageService {
  number: string;
  title: string;
  targets: string;
  description: string;
  capabilities: string[];
}

export interface UniquenessItem {
  title: string;
  desc: string;
}

export interface ServicesPage {
  heroHeading: string;
  heroIntro: string;
  sectorsHeading: string;
  sectors: string[];
  uniquenessHeading: string;
  uniquenessItems: UniquenessItem[];
  updatedAt: string;
}

export type ServicesPageInput = Omit<ServicesPage, "updatedAt">;

export interface Message {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
  read?: boolean;
}

export type MessageInput = Omit<Message, "id" | "createdAt" | "read">;

export interface Service {
  id: string;
  title: string;
  tagline?: string;
  summary: string;
  whyImportant?: string;
  serviceOfferings?: string;
  /** Short audience line on the services overview, e.g. "Communities, Businesses". */
  overviewAudience?: string;
  /** Short capability tags on the services overview. */
  overviewCapabilities?: string[];
  challenges?: string[];
  keyTargets?: string[];
  approach?: string[];
  strategicBenefits?: string[];
  researchEvidence?: string;
  mainImage?: CmsImage;
  order?: number;
  createdAt: string;
  updatedAt: string;
}

export type ServiceInput = Omit<Service, "id" | "createdAt" | "updatedAt">;

export interface LegalPage {
  title: string;
  body: string;
  updatedAt: string;
}

export type LegalPageInput = Omit<LegalPage, "updatedAt">;
