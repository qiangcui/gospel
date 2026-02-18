
import { Category } from './types';

// Map Layout Constants - Increased for larger text and boxes
export const CARD_WIDTH = 280; 
export const CARD_HEIGHT = 240; 
export const GAP_X = 60;
export const GAP_Y = 80;

export const CATEGORY_COLORS: Record<Category, { bg: string; border: string; text: string; light: string; icon: string }> = {
  god: {
    bg: 'bg-blue-600',
    border: 'border-blue-800',
    text: 'text-blue-50',
    light: 'bg-blue-50',
    icon: 'text-blue-600'
  },
  human: {
    bg: 'bg-emerald-600',
    border: 'border-emerald-800',
    text: 'text-emerald-50',
    light: 'bg-emerald-50',
    icon: 'text-emerald-600'
  },
  sin: {
    bg: 'bg-red-600',
    border: 'border-red-900',
    text: 'text-red-50',
    light: 'bg-red-50',
    icon: 'text-red-600'
  },
  salvation: {
    bg: 'bg-amber-500',
    border: 'border-amber-700',
    text: 'text-white',
    light: 'bg-amber-50',
    icon: 'text-amber-600'
  }
};
