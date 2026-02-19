import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const theme = {
  colors: {
    primary: '#FF1E39', // Red from the "Kaydet" button
    secondary: '#000000',
    accent: '#F27D26',
    background: {
      light: '#F8F9FA',
      dark: '#0A0A0A',
    },
    card: {
      light: '#FFFFFF',
      dark: '#1A1A1A',
    }
  },
  spacing: {
    base: 8,
  }
};
