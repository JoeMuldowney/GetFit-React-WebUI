
import { useState } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "@/components/ui/button";

import { nutrientCategories } from "@/data/nutritionData";

import { NutrientInputs } from "./nutritionInputs";

import type { NutrientDefinition } from "@/types/nutritionType";

interface Props {
  nutrientDefinitions: NutrientDefinition[];

  selectedNutrients: string[];
  values: Record<string, string>;

  onAdd: (key: string) => void;
  onChange: (key: string, value: string) => void;
  onRemove: (key: string) => void;
}

export function NutrientAccordion({
  nutrientDefinitions,
  selectedNutrients,
  values,
  onAdd,
  onChange,
  onRemove,
}: Props) {
  const [selected, setSelected] = useState("");

  const availableNutrients =
    nutrientDefinitions.filter(
      (item) =>
        !selectedNutrients.includes(item.key)
    );

  const handleAdd = () => {
    if (!selected) return;

    onAdd(selected);
    setSelected("");
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h3 className="font-semibold">
          Additional Nutrition
        </h3>

        <p className="text-sm text-muted-foreground">
          Add only the nutrients that appear on
          your food label.
        </p>

        <div className="flex flex-col sm:flex-row gap-2">
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">
              Select a nutrient...
            </option>

            {availableNutrients.map((item) => (
              <option key={item.id} value={item.key}>
                {item.label} ({item.unit})
              </option>
            ))}
          </select>

          <Button
            type="button"
            onClick={handleAdd}
            disabled={!selected}
          >
            Add Nutrient
          </Button>
        </div>
      </div>

      <Accordion multiple className="w-full">
        {nutrientCategories.map((category) => {
          const categoryNutrients =
            nutrientDefinitions.filter(
              (item) =>
                item.category === category.key &&
                selectedNutrients.includes(item.key)
            );

          return (
            <AccordionItem
              key={category.key}
              value={category.key}
            >
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  <span>{category.label}</span>

                  <span className="text-xs text-muted-foreground">
                    ({categoryNutrients.length})
                  </span>
                </div>
              </AccordionTrigger>

              <AccordionContent>
                <NutrientInputs
                  nutrients={categoryNutrients}
                  values={values}
                  onChange={onChange}
                  onRemove={onRemove}
                />
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
