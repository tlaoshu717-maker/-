/**
 * Type declarations for the Food Management Application
 */

export interface FoodItem {
  id: string;
  name: string;
  category: 'vegetables' | 'fruits' | 'drinks' | 'fish' | 'meat';
  quantityValue: number;
  quantityUnit: string;
  addedDate: string; // YYYY-MM-DD
  expiryDate: string; // YYYY-MM-DD
  status: 'fresh' | 'warning' | 'critical'; // fresh (green), warning (yellow - near expiry), critical (red - expired/about to expire)
}

export interface FoodCategory {
  id: 'vegetables' | 'fruits' | 'drinks' | 'fish' | 'meat';
  name: string;
  chineseName: string;
  bgColor: string;
  accentBg: string;
  textColor: string;
  iconName: string;
  progress: number; // e.g., representing overall freshness or collection fullness matching Image 8
}

export interface RecipeIngredient {
  name: string;
  requiredQuantity: string;
  category: 'vegetables' | 'fruits' | 'drinks' | 'fish' | 'meat' | 'other';
  available: boolean;
}

export interface Recipe {
  id: string;
  name: string;
  subtitle: string;
  prepTime: string;
  difficulty: '简单' | '中等' | '精细';
  matchPercentage: number; // based on current inventory matching
  ingredients: RecipeIngredient[];
  instructions: string[];
  color: string;
  accentColor: string;
  image?: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  category: 'main' | 'meat' | 'vegetable' | 'condiment'; // 其他主食, 所需肉类, 所需蔬菜类, 所需调味品类
  checked: boolean;
}

export interface Activity {
  id: string;
  title: string;
  tag: string;
  description: string;
  date: string;
  points: number;
  joined: boolean;
  imageColor: string;
}
