// Utilitaires pour les événements
import { Music, Calendar, Palette, Camera, UtensilsCrossed, Gamepad2, Mountain, Sparkles } from 'lucide-react';
import type { Event } from '../types';

export interface CategoryConfig {
  image: string;
  IconComponent: React.ComponentType<{ className?: string }>;
  price: number;
}

export const categoryConfig: Record<string, CategoryConfig> = {
  'Musique': {
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=2070&auto=format&fit=crop',
    IconComponent: Music,
    price: 150
  },
  'Sport': {
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop',
    IconComponent: Gamepad2,
    price: 200
  },
  'Culture': {
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=2070&auto=format&fit=crop',
    IconComponent: Palette,
    price: 100
  },
  'Art': {
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=2070&auto=format&fit=crop',
    IconComponent: Camera,
    price: 120
  },
  'Gastronomie': {
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561b1e?q=80&w=2070&auto=format&fit=crop',
    IconComponent: UtensilsCrossed,
    price: 180
  },
  'Nature': {
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop',
    IconComponent: Mountain,
    price: 250
  },
  'Festival': {
    image: 'https://images.unsplash.com/photo-1478147427282-58a87a120781?q=80&w=2070&auto=format&fit=crop',
    IconComponent: Sparkles,
    price: 300
  },
  'default': {
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2070&auto=format&fit=crop',
    IconComponent: Calendar,
    price: 150
  }
};

export const getCategoryConfig = (categorie: string): CategoryConfig => {
  return categoryConfig[categorie] || categoryConfig['default'];
};

export const truncateDescription = (description: string, maxLength: number = 120): string => {
  return description.length > maxLength 
    ? description.substring(0, maxLength) + '...' 
    : description;
};
