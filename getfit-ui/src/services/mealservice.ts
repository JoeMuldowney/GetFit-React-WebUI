import { apiFetch } from "@/utils/apifetch";
import type { FoodPayload } from "@/types/nutritionType";


export const createMeal = async (payload: FoodPayload) => {
  return apiFetch("https://forgevitahq.com/api/food", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};