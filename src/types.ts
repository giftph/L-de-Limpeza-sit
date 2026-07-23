export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  iconName: string;
  benefits: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'pos-obra' | 'eventos' | 'comercial';
  categoryLabel: string;
  imageUrl: string;
  area: string;
  duration: string;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
}

