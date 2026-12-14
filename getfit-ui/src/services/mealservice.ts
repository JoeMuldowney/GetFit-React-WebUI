import { apiFetch } from "@/utils/apifetch";
import type { FoodPayload } from "@/types/nutritionType";


export const createMeal = async (payload: FoodPayload) => {
  return apiFetch("http://localhost:8000/api/food", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};