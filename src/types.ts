export interface LeadSubmission {
  id: string;
  name: string;
  companyName?: string;
  email: string;
  phone: string;
  fleetSize?: number;
  serviceRequested: string;
  estimatedGallons?: string;
  message?: string;
  submittedAt: string;
}

export interface Review {
  id: string;
  name: string;
  avatarText: string;
  rating: number;
  date: string;
  text: string;
  isLocalGuide?: boolean;
  photoCount?: number;
  reviewCount?: number;
}

export interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  imagePath: string;
  imageAlt: string;
  ctaText: string;
  badge?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
