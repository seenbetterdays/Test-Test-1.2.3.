import { PromptCategory } from './types';
import type { PromptCategoryData } from './types';

export const PROMPT_CATEGORIES: PromptCategoryData[] = [
  {
    category: PromptCategory.SUBJECT,
    color: 'bg-blue-500',
    elements: [
      { name: 'A majestic dragon' }, { name: 'Cyberpunk city' }, { name: 'Enchanted forest' },
      { name: 'A futuristic robot' }, { name: 'An astronaut on Mars' }, { name: 'A serene koi pond' },
      { name: 'A bustling medieval market' }, { name: 'A lone wolf howling' }, { name: 'A steampunk airship' }
    ]
  },
  {
    category: PromptCategory.STYLE,
    color: 'bg-purple-500',
    elements: [
      { name: 'Photorealistic' }, { name: 'Anime / Manga' }, { name: 'Impressionism' },
      { name: 'Surrealism' }, { name: 'Art Deco' }, { name: 'Pixel Art' },
      { name: 'Watercolor' }, { name: 'Gothic Art' }, { name: 'Minimalist' }
    ]
  },
  {
    category: PromptCategory.COMPOSITION,
    color: 'bg-green-500',
    elements: [
      { name: 'Close-up shot' }, { name: 'Wide angle shot' }, { name: 'Rule of thirds' },
      { name: 'Dutch angle' }, { name: 'Symmetrical' }, { name: 'Birds-eye view' },
      { name: 'Low angle shot' }, { name: 'Centered' }, { name: 'Leading lines' }
    ]
  },
  {
    category: PromptCategory.LIGHTING,
    color: 'bg-yellow-500',
    elements: [
      { name: 'Cinematic lighting' }, { name: 'Golden hour' }, { name: 'Neon glow' },
      { name: 'Dramatic shadows' }, { name: 'Soft, diffused light' }, { name: 'Backlit silhouette' },
      { name: 'Studio lighting' }, { name: 'Volumetric lighting' }, { name: 'Ethereal glow' }
    ]
  },
  {
    category: PromptCategory.DETAILS,
    color: 'bg-pink-500',
    elements: [
      { name: 'Intricate details' }, { name: 'Hyperdetailed' }, { name: 'Vibrant colors' },
      { name: 'Monochromatic' }, { name: 'Textured surfaces' }, { name: 'Ethereal particles' },
      { name: 'Gritty and weathered' }, { name: 'Glossy finish' }, { name: 'Dynamic motion blur' }
    ]
  },
  {
    category: PromptCategory.QUALITY,
    color: 'bg-red-500',
    elements: [
      { name: '4K resolution' }, { name: 'Masterpiece' }, { name: 'Best quality' },
      { name: 'Sharp focus' }, { name: 'Award-winning photography' }, { name: 'Unreal Engine 5 render' },
      { name: 'Octane render' }, { name: 'Trending on ArtStation' }, { name: 'Highly detailed' }
    ]
  }
];
