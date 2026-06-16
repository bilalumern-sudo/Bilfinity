export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Dynamic icon rendering via lucide-react
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  services: ServiceItem[];
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  details: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  tagline: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "all" | "marketing" | "branding" | "web";
  categoryLabel: string;
  imageSrc: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  avatarSeed: string; // for high-quality avatar placeholders with picsum/dicebear
}
