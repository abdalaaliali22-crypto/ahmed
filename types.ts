
export interface SkinAnalysisResult {
  skinType: string;
  concerns: string[];
  hydrationLevel: number; // 0-100
  clarityScore: number; // 0-100
  textureScore: number; // 0-100
  summary: string;
  recommendations: {
    category: string;
    action: string;
    product: {
      brand: string;
      name: string;
      imageUrl: string;
      price: string;
      matchPercentage: string;
    };
  }[];
}

export interface IngredientReport {
  safetyRating: number; // 1-10
  efficacyRating: number; // 1-10
  keyIngredients: {
    name: string;
    benefit: string;
    hazardLevel: 'low' | 'medium' | 'high';
  }[];
  irritants: string[];
  summary: string;
}

export interface User {
  email: string;
  name: string;
  picture: string;
  isAuthenticated: boolean;
}

export type ViewState = 'dashboard' | 'analysis' | 'ingredients' | 'regimen' | 'catalog' | 'profile';
