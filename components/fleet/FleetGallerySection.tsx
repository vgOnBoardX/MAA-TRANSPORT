"use client";

import { useState, useMemo } from "react";
import { vehicles, VehicleGroup } from "@/lib/vehicles-data";
import { CategoryFilterChips } from "./CategoryFilterChips";
import { VehicleGrid } from "./VehicleGrid";
import { VehicleDetailPanel } from "./VehicleDetailPanel";

type FilterValue = "all" | VehicleGroup;

export function FleetGallerySection() {
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const filteredVehicles = useMemo(
    () =>
      activeFilter === "all"
        ? vehicles
        : vehicles.filter((v) => v.group === activeFilter),
    [activeFilter]
  );

  const selectedVehicle = useMemo(
    () => vehicles.find((v) => v.id === selectedVehicleId) ?? null,
    [selectedVehicleId]
  );

  const handleSelectVehicle = (id: string) => setSelectedVehicleId(id);
  const handleClosePanel = () => setSelectedVehicleId(null);

  return (
    <section
      id="fleet"
      aria-labelledby="fleet-heading"
      className="py-16 px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto"
    >
      {/* Section header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-1 h-8 rounded-full" style={{ backgroundColor: "#8B1A1A" }} />
          <span className="text-xs font-inter font-bold tracking-widest uppercase text-brand-steel">
            Heavy Construction Equipment
          </span>
        </div>
        <h1
          id="fleet-heading"
          className="font-oswald text-4xl sm:text-5xl font-bold text-brand-charcoal leading-tight"
          style={{ fontFamily: "var(--font-oswald), Oswald, sans-serif" }}
        >
          Our Fleet &amp; Machinery
        </h1>
        <p className="mt-3 text-brand-steel font-inter max-w-xl leading-relaxed">
          10 categories of heavy construction equipment available for hire — from
          earthmoving and compaction to haulage and paving. Call us to check
          availability and pricing.
        </p>
      </div>

      {/* Filter chips */}
      <div className="mb-8">
        <CategoryFilterChips active={activeFilter} onChange={setActiveFilter} />
      </div>

      {/* Count label */}
      <p className="mb-5 text-xs font-inter text-brand-steel" aria-live="polite">
        Showing {filteredVehicles.length} of {vehicles.length} categories
        {activeFilter !== "all" ? ` · ${activeFilter}` : ""}
      </p>

      {/* Grid */}
      <VehicleGrid
        vehicles={filteredVehicles}
        onSelectVehicle={handleSelectVehicle}
      />

      {/* Detail panel */}
      <VehicleDetailPanel vehicle={selectedVehicle} onClose={handleClosePanel} />
    </section>
  );
}
