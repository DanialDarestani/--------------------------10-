export interface IELTSPath {
  id: 'academic' | 'general' | 'retake';
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  painPoint: string;
  audience: string;
  coreFocus: string[];
  cta: string;
}

export interface Problem {
  id: string;
  pain: string;
  empathy: string;
  solution: string;
  benefit: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  deliverable: string;
  champaneBadge: string;
}

export interface Testimonial {
  id: number;
  name: string;
  avatarSeed: string;
  initialScore: string;
  finalScore: string;
  bandGain: string;
  path: 'Academic' | 'General' | 'Retake';
  quote: string;
  resultDoc: string;
}

export interface Program {
  id: string;
  title: string;
  duration: string;
  targetAudience: string;
  features: string[];
  highlight: string;
  priceEstimate: string;
  vipPricePerSession: number;
  groupPricePerSession: number;
  minSessions: number;
  maxSessions: number;
  defaultSessions: number;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export interface SuccessStory {
  id: number;
  name: string;
  avatarColor: string;
  tag: 'academic' | 'general' | 'retake';
  tags: string[];
  target: string;
  startState?: string;
  outcome: string;
  duration: string;
  problem: string;
  pathway: string;
  testimonial: string;
  certificateUrl?: string;
}

export interface QuoteTestimonial {
  quote: string;
  author: string;
  exam: string;
}

export interface TrackingSignal {
  clicks: {
    heroCta: number;
    pathAcademic: number;
    pathGeneral: number;
    pathRetake: number;
    problemSolved: number;
    worksCta: number;
    testiSlider: number;
    programDetails: number;
    faqOpens: number;
    finalCta: number;
    consultBook: number;
  };
  scrollDepth: number; // 0-100 percentage
  faqsOpened: Set<number>;
  currentDiagnosticStep: number;
  assessmentScore: number;
  timeOnPage: number; // in seconds
}
