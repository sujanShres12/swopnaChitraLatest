
export type Section = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'film' | 'music' | 'ads' | 'photo';
  icon: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  initials: string;
}
