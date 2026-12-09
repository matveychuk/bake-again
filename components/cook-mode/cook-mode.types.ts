import type { AssistantConfiguration } from '@/lib/assistant/contracts';
import type { StepMediaItem } from '@/components/recipe/step-media-sequence';

export type CookMediaItem = StepMediaItem;

export type CookIngredient = {
  guide?: import('../../content/recipes/localized-recipe.types.ts').IngredientGuide;
  id: string;
  name: string;
  primary?: string;
  secondary?: string;
  note?: string;
};

export type CookStep = {
  lessonLinks?: import('../../content/commerce/recipe-lesson-links.ts').RecipeLessonLink[];
  preparedAnswers?: import('../../content/recipes/step-help.ts').PreparedStepAnswer[];
  technique?: import('../../content/techniques/types.ts').TechniqueReference;
  stepIds: [string, ...string[]];
  number: string;
  meta: string;
  title: string;
  instructions: string[];
  ingredients: CookIngredient[];
  checkpoint?: string;
  tip?: string;
  timerSeconds?: number;
  timerOptionsSeconds?: number[];
  /** Localized phase names keyed by duration; used when a step has multiple phases. */
  timerOptionLabels?: Record<number, string>;
  media?: CookMediaItem[];
};

export type CookModeDefinition = {
  recipeId: string;
  recipeVersionId: string;
  recipeTitle: string;
  detailHref: string;
  totalSteps: number;
  assistant?: {
    recipeId: string;
    recipeVersionId: string;
  };
  getState: (locationSearch: string) => {
    /** Exact composed version, including a selected cream when applicable. */
    recipeVersionId?: string;
    isAdjusted: boolean;
    evidence?: {
      status: 'tested' | 'calculated' | 'suggested';
      explanation: string;
    };
    steps: CookStep[];
    allIngredients?: CookIngredient[];
    ingredientSections?: Array<{
      id: string;
      title: string;
      items: CookIngredient[];
    }>;
    assistantConfiguration?: AssistantConfiguration;
    unavailableReason?: string;
  };
};
