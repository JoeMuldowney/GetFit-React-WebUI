
import { useState } from "react";
import type { NutritionFormValues } from "@/types/nutritionType";

const initialValues: NutritionFormValues = {
  name: "",
  foodGroup: "",
  servingSize: "",
  servingUnit: "g",

  calories: "",
  protein: "",
  carbohydrates: "",
  totalFat: "",

  nutrients: {},
  selectedNutrients: [],
};

export function useNutritionForm() {
  const [form, setForm] =
    useState<NutritionFormValues>(initialValues);

  const updateField = (
    field: keyof NutritionFormValues,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const updateNutrient = (
    key: string,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      nutrients: {
        ...prev.nutrients,
        [key]: value,
      },
    }));
  };

  const addNutrient = (key: string) => {
    setForm((prev) => {
      if (prev.selectedNutrients.includes(key)) {
        return prev;
      }

      return {
        ...prev,
        selectedNutrients: [
          ...prev.selectedNutrients,
          key,
        ],
      };
    });
  };

  const removeNutrient = (key: string) => {
    setForm((prev) => {
      const nutrients = { ...prev.nutrients };
      delete nutrients[key];

      return {
        ...prev,
        nutrients,
        selectedNutrients:
          prev.selectedNutrients.filter(
            (item) => item !== key
          ),
      };
    });
  };

  const resetForm = () => {
    setForm(initialValues);
  };

  return {
    form,
    updateField,
    updateNutrient,
    addNutrient,
    removeNutrient,
    resetForm,
  };
}
