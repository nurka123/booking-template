export interface Service {
  id: string;
  name: string;
  durationMinutes: number;
  price: number;
  description: string;
  image?: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface BusinessHours {
  start: string; // "09:00"
  end: string;   // "18:00"
  days: number[]; // 0=Sun, 1=Mon, etc.
}

export interface Appointment {
  id: string;
  serviceId: string;
  staffId: string;
  date: string; // ISO String
  customerName: string;
  customerEmail: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  avatar?: string;
}

// Config Types
export interface NavItem {
  label: string;
  href: string;
}

export interface HeroSection {
  title: string;
  subtitle: string;
  ctaText: string;
  backgroundImage: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string; // Lucide icon name
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    logoText: string;
  };
  navigation: NavItem[];
  hero: HeroSection;
  features: {
    show: boolean;
    title: string;
    items: Feature[];
  };
  services: {
    title: string;
    items: Service[];
  };
  reviews: {
    show: boolean;
    title: string;
    items: Review[];
  };
  footer: {
    columns: {
      title: string;
      links: NavItem[];
    }[];
    copyright: string;
  };
  businessSettings: {
    hours: BusinessHours;
    slotInterval: number; // minutes
  };
}