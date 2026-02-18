
export type Category = 'god' | 'human' | 'sin' | 'salvation';

export interface DiagramNode {
  id: string;
  title: string;
  category: Category;
  icon: string; // Icon name for mapping
  description: string[]; // Short keywords
  bibleVerse: string; // New: Bible verse for the card
  summary: string; // Tooltip/Subtitle
  details: string; // Full story for modal
  level: number;
  children?: DiagramNode[];
}

export interface Point {
  x: number;
  y: number;
}
