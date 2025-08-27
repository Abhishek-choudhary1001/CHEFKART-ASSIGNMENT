// Category type
export interface Category {
    readonly id: number;
    readonly name: string;
    readonly image: string;
    readonly isRecommendedForMealSuggestion: boolean;
  }
  
  // Dish type options
  export type DishType = 'VEG' | 'NON_VEG';
  export type MealType = 'Starter' | 'Main Course' | 'Dessert' | 'Sides';
  // Optional: Define a union type for dishType if it has fixed values
  export type DishSubType = 'Appetizer' | 'Main Dish' | 'Sweet' | 'Side' | string;
  
  // Dish interface
  export interface Dish {
    readonly id: number;
    readonly name: string;
    readonly type: DishType;       // VEG or NON_VEG
    readonly mealType: MealType;   // Starter, Main Course, Dessert, Sides
    readonly dishType: DishSubType; // More specific classification
    readonly description: string;
    readonly image: string | null;
    readonly categoryId: number;
    readonly category: Category;
    readonly forChefit: boolean;
    readonly forParty: boolean;
    readonly nameHi?: string;  // Optional Hindi name
    readonly nameBn?: string;  // Optional Bengali name
    readonly ingredients?: string[];
  }
  