
import type { NutrientDefinition } from "@/types/nutritionType";

export const nutrientDefinitions: NutrientDefinition[] = [
  // FATS
  {
    key: "saturated_fat",
    label: "Saturated Fat",
    category: "fats",
    unit: "g",
  },
  {
    key: "trans_fat",
    label: "Trans Fat",
    category: "fats",
    unit: "g",
  },
  {
    key: "monounsaturated_fat",
    label: "Monounsaturated Fat",
    category: "fats",
    unit: "g",
  },
  {
    key: "polyunsaturated_fat",
    label: "Polyunsaturated Fat",
    category: "fats",
    unit: "g",
  },

  // CARBOHYDRATES
  {
    key: "dietary_fiber",
    label: "Dietary Fiber",
    category: "carbohydrates",
    unit: "g",
  },
  {
    key: "total_sugars",
    label: "Total Sugars",
    category: "carbohydrates",
    unit: "g",
  },
  {
    key: "added_sugars",
    label: "Added Sugars",
    category: "carbohydrates",
    unit: "g",
  },

  // VITAMINS
  {
    key: "vitamin_a",
    label: "Vitamin A",
    category: "vitamins",
    unit: "mcg",
  },
  {
    key: "vitamin_c",
    label: "Vitamin C",
    category: "vitamins",
    unit: "mg",
  },
  {
    key: "vitamin_d",
    label: "Vitamin D",
    category: "vitamins",
    unit: "mcg",
  },
  {
    key: "vitamin_e",
    label: "Vitamin E",
    category: "vitamins",
    unit: "mg",
  },
  {
    key: "vitamin_k",
    label: "Vitamin K",
    category: "vitamins",
    unit: "mcg",
  },
  {
    key: "vitamin_b6",
    label: "Vitamin B6",
    category: "vitamins",
    unit: "mg",
  },
  {
    key: "vitamin_b12",
    label: "Vitamin B12",
    category: "vitamins",
    unit: "mcg",
  },
  {
    key: "folate",
    label: "Folate",
    category: "vitamins",
    unit: "mcg",
  },
  {
    key: "thiamin",
    label: "Thiamin (B1)",
    category: "vitamins",
    unit: "mg",
  },
  {
    key: "riboflavin",
    label: "Riboflavin (B2)",
    category: "vitamins",
    unit: "mg",
  },
  {
    key: "niacin",
    label: "Niacin (B3)",
    category: "vitamins",
    unit: "mg",
  },

  // MINERALS
  {
    key: "calcium",
    label: "Calcium",
    category: "minerals",
    unit: "mg",
  },
  {
    key: "iron",
    label: "Iron",
    category: "minerals",
    unit: "mg",
  },
  {
    key: "potassium",
    label: "Potassium",
    category: "minerals",
    unit: "mg",
  },
  {
    key: "sodium",
    label: "Sodium",
    category: "minerals",
    unit: "mg",
  },
  {
    key: "magnesium",
    label: "Magnesium",
    category: "minerals",
    unit: "mg",
  },
  {
    key: "zinc",
    label: "Zinc",
    category: "minerals",
    unit: "mg",
  },
  {
    key: "phosphorus",
    label: "Phosphorus",
    category: "minerals",
    unit: "mg",
  },

  // OTHER
  {
    key: "cholesterol",
    label: "Cholesterol",
    category: "other",
    unit: "mg",
  },
  {
    key: "caffeine",
    label: "Caffeine",
    category: "other",
    unit: "mg",
  },
];

export const nutrientCategories = [
  { key: "fats", label: "Fats" },
  { key: "carbohydrates", label: "Carbohydrates" },
  { key: "vitamins", label: "Vitamins" },
  { key: "minerals", label: "Minerals" },
  { key: "other", label: "Other Nutrients" },
] as const;
