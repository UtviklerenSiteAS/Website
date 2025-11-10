export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  order: number;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  gradient: string;
  order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  order: number;
}

export interface Stats {
  id: string;
  value: string;
  label: string;
  order: number;
}

export interface WhyChooseUs {
  id: string;
  title: string;
  description: string;
  order: number;
}

