
export type NutrientCategory =
  | "fats"
  | "carbohydrates"
  | "vitamins"
  | "minerals"
  | "other";

export interface NutrientDefinition {
  key: string;
  label: string;
  category: NutrientCategory;
  unit: string;
}

export interface NutritionFormValues {
  name: string;
  foodGroup: string;
  servingSize: string;
  servingUnit: string;

  calories: string;
  protein: string;
  carbohydrates: string;
  totalFat: string;

  nutrients: Record<string, string>;
  selectedNutrients: string[];
}

export interface FoodPayload {
  name: string;
  food_group: string;
  serving_size: number;
  serving_unit: string;

  nutrition: {
    calories?: number;
    protein?: number;
    carbohydrates?: number;
    total_fat?: number;

    nutrients: {
      key: string;
      amount: number;
      unit: string;
    }[];
  };
}
