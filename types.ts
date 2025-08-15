export enum PromptCategory {
  SUBJECT = 'Subject',
  STYLE = 'Style',
  COMPOSITION = 'Composition',
  LIGHTING = 'Lighting',
  DETAILS = 'Details',
  QUALITY = 'Quality'
}

export interface PromptElement {
  id: string;
  name: string;
  category: PromptCategory;
  color: string;
}

export interface PromptCategoryData {
  category: PromptCategory;
  color: string;
  elements: Omit<PromptElement, 'category' | 'color' | 'id'>[];
}

export interface GeneratedImage {
  id: string;
  prompt: string;
  src: string;
}
