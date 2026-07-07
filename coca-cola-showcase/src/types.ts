export interface FlavourVariant {
  id: string;
  name: string;
  tagline: string;
  description: string;
  accentColor: string; // Tailwind class
  glowColor: string; // CSS style or custom glow class
  textColor: string;
  bgColor: string;
  nutrition: {
    calories: string;
    sugar: string;
    sodium: string;
  };
  funFact: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface ServingState {
  temperature: number; // in Celsius
  glassType: 'contour' | 'tumbler' | 'can';
  iceCubes: number;
  garnish: 'none' | 'lime' | 'lemon' | 'cherry';
  isPoured: boolean;
}
