import { LucideIcon } from 'lucide-react';

export type Mood = 'Reflective' | 'Happy' | 'Calm' | 'Cozy' | 'Energetic';

export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  tag?: string;
  moods: Mood[];
}

export interface MoodConfig {
  name: Mood;
  color: string;
  icon: string;
  headline: string;
  description: string;
}

export const MOOD_CONFIGS: Record<Mood, MoodConfig> = {
  Reflective: {
    name: 'Reflective',
    color: '#5336e2',
    icon: 'auto_awesome',
    headline: "It's okay to have quiet days.",
    description: "Here's a little something to brighten your space."
  },
  Happy: {
    name: 'Happy',
    color: '#f48c25',
    icon: 'sentiment_very_satisfied',
    headline: "You're looking bright!",
    description: "Treat yourself to keep the vibe going. We've picked these just for your current mood."
  },
  Calm: {
    name: 'Calm',
    color: '#10b981',
    icon: 'self_improvement',
    headline: "Find your inner peace.",
    description: "Soft textures and soothing scents to help you unwind."
  },
  Cozy: {
    name: 'Cozy',
    color: '#8b5cf6',
    icon: 'bed',
    headline: "Warmth for the soul.",
    description: "Everything you need for a perfect night in."
  },
  Energetic: {
    name: 'Energetic',
    color: '#ef4444',
    icon: 'bolt',
    headline: "Fuel your fire!",
    description: "Bold colors and high energy to match your drive."
  }
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Weighted Blankets',
    price: '$89.00',
    image: 'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?q=80&w=800&auto=format&fit=crop',
    tag: "Editor's Pick",
    moods: ['Reflective', 'Cozy', 'Calm']
  },
  {
    id: '2',
    name: 'Calming Herbal Tea',
    price: '$12.50',
    image: 'https://images.unsplash.com/photo-1576091160550-2173bdd99625?q=80&w=800&auto=format&fit=crop',
    moods: ['Reflective', 'Calm']
  },
  {
    id: '3',
    name: 'Lo-fi Vinyl Records',
    price: '$34.00',
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=800&auto=format&fit=crop',
    moods: ['Reflective', 'Cozy']
  },
  {
    id: '4',
    name: 'Scented Soy Candles',
    price: '$22.00',
    image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=800&auto=format&fit=crop',
    moods: ['Reflective', 'Happy', 'Calm']
  },
  {
    id: '5',
    name: 'Sunny Day Scented Candle',
    price: '$24.00',
    image: 'https://images.unsplash.com/photo-1596430189910-ea6299ca2ee8?q=80&w=800&auto=format&fit=crop',
    tag: 'Best Match',
    moods: ['Happy']
  },
  {
    id: '6',
    name: 'Bright Yellow Headphones',
    price: '$129.99',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    moods: ['Happy', 'Energetic']
  },
  {
    id: '7',
    name: 'Gourmet Chocolate Box',
    price: '$35.50',
    image: 'https://images.unsplash.com/photo-1549007994-cb92cfd74484?q=80&w=800&auto=format&fit=crop',
    tag: 'Mood Booster',
    moods: ['Happy', 'Cozy']
  },
  {
    id: '8',
    name: 'Instant Smile Camera',
    price: '$89.00',
    image: 'https://images.unsplash.com/photo-1526170315873-3a9204739963?q=80&w=800&auto=format&fit=crop',
    moods: ['Happy', 'Energetic']
  }
];
