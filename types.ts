import { LucideIcon } from 'lucide-react';

export interface SlideData {
  id: string;
  type: 'intro' | 'identity' | 'career' | 'keywords' | 'vision';
  title: string;
  subtitle?: string;
  content: {
    heading?: string;
    description: string;
    points?: string[];
    icon?: LucideIcon;
  }[];
  theme: 'water' | 'wood' | 'fire' | 'dark';
}