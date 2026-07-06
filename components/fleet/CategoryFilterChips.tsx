"use client";

import { VehicleGroup, vehicleGroups } from "@/lib/vehicles-data";
import { cn } from "@/lib/utils";

type FilterValue = "all" | VehicleGroup;

interface CategoryFilterChipsProps {
  active: FilterValue;
  onChange: (group: FilterValue) => void;
}

const ALL_FILTERS: { label: string; value: FilterValue }[] = [
  { label: "All", value: "all" },
  ...vehicleGroups.map((g) => ({ label: g, value: g as FilterValue })),
];

export function CategoryFilterChips({ active, onChange }: CategoryFilterChipsProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter fleet by category"
    >
      {ALL_FILTERS.map(({ label, value }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          aria-pressed={active === value}
          className={cn(
            "px-4 py-1.5 text-sm font-inter font-medium rounded-full border transition-all duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber focus-visible:ring-offset-1",
            active === value
              ? "bg-brand-red border-brand-red text-white"
              : "bg-white border-brand-border text-brand-steel hover:border-brand-red hover:text-brand-red"
          )}
          style={active === value ? { backgroundColor: "#8B1A1A", borderColor: "#8B1A1A" } : {}}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
