import { apiFetch } from "@/utils/apifetch";

interface DrinkPayload {
  drink_items: Record<string, number>;
}

export const createDrink = async (payload: DrinkPayload) => {
  return apiFetch("http://localhost:8000/api/meal", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};