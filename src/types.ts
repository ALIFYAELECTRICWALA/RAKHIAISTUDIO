export type PageRoute = 'home' | 'work' | 'services' | 'products' | 'contact';

export type PortfolioCategory =
  | 'All'
  | 'AI Filmmaking'
  | 'UGC Advertisements'
  | 'Brand Films & Product Ads'
  | 'VFX & Visual Effects'
  | 'Micro Dramas'
  | 'YouTube Content Creation'
  | 'AI Filmmaking Education';

export type ProductCategory =
  | 'all'
  | 'luts'
  | 'prompts'
  | 'masterclasses'
  | 'templates';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  description: string;
  image: string;
  alt: string;
  duration: string;
  year: string;
  format: string;
  isSample?: boolean;
}

export interface ServiceItem {
  id: string;
  kicker: string;
  title: string;
  description: string;
  deliverables: string;
  image: string;
  alt: string;
  actionType: 'watch' | 'book';
  colSpanClass: string;
  duration: string;
  inquiryServiceValue: string;
}

export interface ProductItem {
  id: string;
  title: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  description: string;
  price: number;
  image: string;
  alt: string;
  previewSubtitle: string;
  previewDuration: string;
  highlights: string[];
}

export interface ScreeningMedia {
  title: string;
  category: string;
  description: string;
  image: string;
  durationSeconds: number;
  durationLabel: string;
  isSample?: boolean;
  chapters?: Array<{ label: string; timeSeconds: number; image: string; note: string }>;
}

export interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  brief: string;
  createdAt: string;
}

export interface StoredBooking {
  id: string;
  name: string;
  email: string;
  topic: string;
  dateLabel: string;
  timeSlot: string;
  createdAt: string;
}
