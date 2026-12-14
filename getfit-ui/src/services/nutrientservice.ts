import type { NutrientDefinition } from "@/types/nutritionType";

interface NutrientApiResponse {
  id: number;
  key: string;
  name: string;
  category: string;
  unit: string;
  basis_unit: string;
}

export async function getNutrients(): Promise<NutrientDefinition[]> {
  const response = await fetch("https://forgevitahq.com/api/nutrients");

  if (!response.ok) {
    throw new Error("Failed to retrieve nutrients");
  }

  const data: NutrientApiResponse[] = await response.json();

  return data.map((item) => ({
    id: item.id,
    key: item.key,
    label: item.name,
    category: item.category,
    unit: item.unit,
  }));
}