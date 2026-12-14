
import type { NutrientDefinition } from "@/types/nutritionType";

export const nutrientDefinitions: NutrientDefinition[] = [
  // FATS
  { id: 1, key: "saturated_fat", label: "Saturated Fat", category: "fats", unit: "g" },
  { id: 2, key: "trans_fat", label: "Trans Fat", category: "fats", unit: "g" },
  { id: 3, key: "monounsaturated_fat", label: "Monounsaturated Fat", category: "fats", unit: "g" },
  { id: 4, key: "polyunsaturated_fat", label: "Polyunsaturated Fat", category: "fats", unit: "g" },

  // CARBOHYDRATES
  { id: 5, key: "dietary_fiber", label: "Dietary Fiber", category: "carbohydrates", unit: "g" },
  { id: 6, key: "total_sugars", label: "Total Sugars", category: "carbohydrates", unit: "g" },
  { id: 7, key: "added_sugars", label: "Added Sugars", category: "carbohydrates", unit: "g" },

  // VITAMINS
  { id: 8, key: "vitamin_a", label: "Vitamin A", category: "vitamins", unit: "mcg" },
  { id: 9, key: "vitamin_c", label: "Vitamin C", category: "vitamins", unit: "mg" },
  { id: 10, key: "vitamin_d", label: "Vitamin D", category: "vitamins", unit: "mcg" },
  { id: 11, key: "vitamin_e", label: "Vitamin E", category: "vitamins", unit: "mg" },
  { id: 12, key: "vitamin_k", label: "Vitamin K", category: "vitamins", unit: "mcg" },
  { id: 13, key: "vitamin_b6", label: "Vitamin B6", category: "vitamins", unit: "mg" },
  { id: 14, key: "vitamin_b12", label: "Vitamin B12", category: "vitamins", unit: "mcg" },
  { id: 15, key: "folate", label: "Folate", category: "vitamins", unit: "mcg" },
  { id: 16, key: "thiamin", label: "Thiamin (B1)", category: "vitamins", unit: "mg" },
  { id: 17, key: "riboflavin", label: "Riboflavin (B2)", category: "vitamins", unit: "mg" },
  { id: 18, key: "niacin", label: "Niacin (B3)", category: "vitamins", unit: "mg" },

  // MINERALS
  { id: 19, key: "calcium", label: "Calcium", category: "minerals", unit: "mg" },
  { id: 20, key: "iron", label: "Iron", category: "minerals", unit: "mg" },
  { id: 21, key: "potassium", label: "Potassium", category: "minerals", unit: "mg" },
  { id: 22, key: "sodium", label: "Sodium", category: "minerals", unit: "mg" },
  { id: 23, key: "magnesium", label: "Magnesium", category: "minerals", unit: "mg" },
  { id: 24, key: "zinc", label: "Zinc", category: "minerals", unit: "mg" },
  { id: 25, key: "phosphorus", label: "Phosphorus", category: "minerals", unit: "mg" },

  // OTHER
  { id: 26, key: "cholesterol", label: "Cholesterol", category: "other", unit: "mg" },
  { id: 27, key: "caffeine", label: "Caffeine", category: "other", unit: "mg" },
];

export const nutrientCategories = [
  { key: "fats", label: "Fats" },
  { key: "carbohydrates", label: "Carbohydrates" },
  { key: "vitamins", label: "Vitamins" },
  { key: "minerals", label: "Minerals" },
  { key: "other", label: "Other Nutrients" },
] as const;
