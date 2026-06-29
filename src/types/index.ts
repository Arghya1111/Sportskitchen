export interface Meal {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
    calories: number;
  };
  tags: string[];
}