
export enum SlideType {
  TITLE = 'TITLE',
  CONTENT_LIST = 'CONTENT_LIST',
  TWO_COLUMN = 'TWO_COLUMN',
  CHART = 'CHART',
  CONCLUSION = 'CONCLUSION',
  SECTION_HEADER = 'SECTION_HEADER',
  QUOTE = 'QUOTE', // New: For emphasis
  EQUATION = 'EQUATION' // New: For regression models/formulas
}

export type ThemeType = 'pink' | 'blue' | 'yellow';

export interface SlideData {
  id: number;
  type: SlideType;
  title: string;
  subtitle?: string;
  content?: string[];
  secondaryContent?: string[]; // For two-column layouts
  chartData?: any[]; // For chart slides
  footer?: string;
  theme?: ThemeType; // Chiikawa character themes
  characterAction?: 'peek' | 'dance' | 'sleep' | 'cheer'; // New: Character behavior
}
