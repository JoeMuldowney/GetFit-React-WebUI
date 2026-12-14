
import type { SyntheticEvent} from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { NutrientAccordion } from "@/components/nutrition/nutritionAccordion";

import { useNutritionForm } from "@/hooks/useNutritionForm";

import { getNutrients } from "@/services/nutrientservice";
import type { NutrientDefinition } from "@/types/nutritionType";

import { createMeal } from "@/services/mealservice";

import type { FoodPayload } from "@/types/nutritionType";

function AddMeal() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [nutrientDefinitions, setNutrientDefinitions] =
    useState<NutrientDefinition[]>([]);

  
  useEffect(() => {
  async function loadNutrients() {
    try {
      const data = await getNutrients();
      setNutrientDefinitions(data);
    } catch (err) {
      console.error("Failed to load nutrients:", err);
      setError("Unable to load nutrient definitions.");
    }
  }

  loadNutrients();
  }, []);

  const {
    form,
    updateField,
    updateNutrient,
    addNutrient,
    removeNutrient,
    resetForm,
  } = useNutritionForm();

  const handleClear = () => {
    resetForm();
    setError("");
  };

  const handleSubmit = async (
    e: SyntheticEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    const servingSize = Number(form.servingSize);

    if (
      !form.name.trim() ||
      !form.servingSize.trim() ||
      !Number.isFinite(servingSize) ||
      servingSize <= 0 ||
      !form.servingUnit
    ) {
      setError(
        "Please enter a food name and a valid serving size."
      );
      return;
    }

    const toOptionalNumber = (
      value: string
    ): number | undefined => {
      if (value.trim() === "") return undefined;

      const number = Number(value);

      if (!Number.isFinite(number) || number < 0) {
        throw new Error(
          "Nutrition values must be valid non-negative numbers."
        );
      }

      return number;
    };

    try {
      setLoading(true);

      const nutrients = form.selectedNutrients.flatMap(
        (nutrient_id) => {
          const value = form.nutrients[nutrient_id];

          // An empty optional field is not reported.
          if (value === undefined || value.trim() === "") {
            return [];
          }

          const definition = nutrientDefinitions.find(
            (item) => item.key === nutrient_id
          );

          if (!definition) return [];

          const amount = toOptionalNumber(value);

          if (amount === undefined) return [];

        return [
          {
            nutrient_id: definition.id,
            amount,
          },
        ];
        }
      );

      const payload: FoodPayload = {
        name: form.name.trim(),
        food_group: form.foodGroup.trim(),
        serving_size: servingSize,
        serving_unit: form.servingUnit,
        
        nutrition: {
          calories: toOptionalNumber(form.calories),
          protein: toOptionalNumber(form.protein),
          carbohydrates: toOptionalNumber(
            form.carbohydrates
          ),
          total_fat: toOptionalNumber(form.totalFat),
          nutrients,
        },
      };

      await createMeal(payload);

      navigate("/home");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to save food.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl p-4 sm:p-6">
      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Add Food</CardTitle>

            <CardDescription>
              Enter information from your food's
              nutrition label.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8">

            {/* FOOD INFORMATION */}

            <section className="space-y-4">
              <h3 className="font-semibold">
                Food Information
              </h3>

              <div className="grid gap-2">
                <Label htmlFor="name">
                  Food Name
                </Label>

                <Input
                  id="name"
                  placeholder="e.g. Greek Yogurt"
                  value={form.name}
                  onChange={(e) =>
                    updateField("name", e.target.value)
                  }
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="foodGroup">
                  Food Group
                </Label>

                <Input
                  id="foodGroup"
                  placeholder="e.g. Dairy"
                  value={form.foodGroup}
                  onChange={(e) =>
                    updateField(
                      "foodGroup",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="servingSize">
                    Serving Size
                  </Label>

                  <Input
                    id="servingSize"
                    type="number"
                    min="0.01"
                    step="any"
                    placeholder="170"
                    value={form.servingSize}
                    onChange={(e) =>
                      updateField(
                        "servingSize",
                        e.target.value
                      )
                    }
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="servingUnit">
                    Unit
                  </Label>

                  <select
                    id="servingUnit"
                    value={form.servingUnit}
                    onChange={(e) =>
                      updateField(
                        "servingUnit",
                        e.target.value
                      )
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="g">Grams (g)</option>
                    <option value="ml">Milliliters (ml)</option>
                    <option value="oz">Ounces (oz)</option>
                    <option value="cup">Cup</option>
                    <option value="piece">Piece</option>
                    <option value="serving">Serving</option>
                  </select>
                </div>
              </div>
            </section>

            <div className="border-t" />

            {/* BASIC NUTRITION */}

            <section className="space-y-4">
              <div>
                <h3 className="font-semibold">
                  Basic Nutrition
                </h3>

                <p className="text-sm text-muted-foreground">
                  Main nutritional information.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="grid gap-2">
                  <Label htmlFor="calories">
                    Calories (kcal)
                  </Label>

                  <Input
                    id="calories"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    value={form.calories}
                    onChange={(e) =>
                      updateField(
                        "calories",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="protein">
                    Protein (g)
                  </Label>

                  <Input
                    id="protein"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    value={form.protein}
                    onChange={(e) =>
                      updateField(
                        "protein",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="carbohydrates">
                    Total Carbohydrates (g)
                  </Label>

                  <Input
                    id="carbohydrates"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    value={form.carbohydrates}
                    onChange={(e) =>
                      updateField(
                        "carbohydrates",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="totalFat">
                    Total Fat (g)
                  </Label>

                  <Input
                    id="totalFat"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    value={form.totalFat}
                    onChange={(e) =>
                      updateField(
                        "totalFat",
                        e.target.value
                      )
                    }
                  />
                </div>

              </div>
            </section>

            <div className="border-t" />

            {/* ADDITIONAL NUTRITION */}

          <NutrientAccordion
            nutrientDefinitions={nutrientDefinitions}
            selectedNutrients={form.selectedNutrients}
            values={form.nutrients}
            onAdd={addNutrient}
            onChange={updateNutrient}
            onRemove={removeNutrient}
          />

            {error && (
              <div
                role="alert"
                className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
              >
                {error}
              </div>
            )}

          </CardContent>

          <CardFooter className="flex flex-col gap-2">
            <Button
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Food"}
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleClear}
              disabled={loading}
            >
              Clear Form
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}

export default AddMeal;
