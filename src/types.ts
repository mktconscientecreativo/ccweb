export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  badge: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  iconName: string;
  services: ServiceItem[];
}

export interface ProjectShowcase {
  id: string;
  title: string;
  category: 'eventos' | 'audiovisual' | 'stands' | 'experiencias';
  categoryLabel: string;
  description: string;
  image: string;
  highlights: string[];
  specs: string;
}

export interface QuoteFormData {
  name: string;
  company: string;
  contact: string; // WhatsApp or email
  service: string;
  message: string;
}
