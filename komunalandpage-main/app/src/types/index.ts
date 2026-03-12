export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'digital' | 'fisico';
  stock: number;
  createdAt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  image: string;
  videoUrl?: string;
  link?: string;
  services: string[];
  results: string;
  createdAt: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  description: string;
  image: string;
}

export interface SiteContent {
  hero: {
    headline: string;
    subheadline: string;
    ctaText: string;
  };
  about: {
    title: string;
    description: string;
    secondaryText: string;
  };
  history: {
    title: string;
    subtitle: string;
    milestones: { year: string; title: string; description: string }[];
  };
  services: {
    title: string;
    subtitle: string;
  };
  team: {
    title: string;
    subtitle: string;
  };
  kioskito: {
    bannerImage: string;
    bannerLink: string;
    title: string;
    subtitle: string;
    ctaText: string;
  };
  objetivos: {
    title: string;
    items: { text: string }[];
  };
  publico: {
    title: string;
    subtitle: string;
    segments: { title: string; description: string }[];
  };
  impacto: {
    title: string;
    subtitle: string;
    stats: { number: string; label: string }[];
    closingText: string;
  };
  portfolio: {
    title: string;
    subtitle: string;
    ctaText: string;
  };
  contact: {
    title: string;
    subtitle: string;
    whatsappLink: string;
    email: string;
    phone: string;
    address: string;
  };
  footer: {
    description: string;
  };
  logo: {
    image: string;
    text: string;
  };
}

export interface AdminData {
  username: string;
  password: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    tiktok: string;
    behance: string;
    linkedin: string;
  };
}
