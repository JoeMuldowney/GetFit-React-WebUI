
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

import type { NutrientDefinition } from "@/types/nutritionType";

interface Props {
  nutrients: NutrientDefinition[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onRemove: (key: string) => void;
}

export function NutrientInputs({
  nutrients,
  values,
  onChange,
  onRemove,
}: Props) {
  if (nutrients.length === 0) {
    return (
      <p className="text-sm text-muted-foreground py-2">
        No nutrients added to this section yet.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {nutrients.map((nutrient) => (
        <div
          key={nutrient.key}
          className="grid gap-2"
        >
          <div className="flex items-center justify-between">
            <Label htmlFor={nutrient.key}>
              {nutrient.label}
            </Label>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              aria-label={`Remove ${nutrient.label}`}
              onClick={() => onRemove(nutrient.key)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="relative">
            <Input
              id={nutrient.key}
              type="number"
              min="0"
              step="any"
              placeholder="0"
              className="pr-12"
              value={values[nutrient.key] ?? ""}
              onChange={(e) =>
                onChange(
                  nutrient.key,
                  e.target.value
                )
              }
            />

            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
              {nutrient.unit}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
