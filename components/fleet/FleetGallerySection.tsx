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
          We have all types of machinery on rental or contractual basis. We are
          willing to serve you with the best service &amp; price.
          <br />
          <br />
          Thanking you and assuring you our best attention and service all the time.
        </p>

        {/* Trailer Feature Card */}
        <div
          className="mt-8 w-full max-w-3xl rounded-2xl overflow-hidden"
          style={{ boxShadow: "0 8px 32px rgba(139,26,26,0.18)" }}
        >
          {/* Top accent bar */}
          <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #8B1A1A 0%, #F5A500 100%)" }} />

          <div
            className="px-6 py-6 sm:px-8 sm:py-7"
            style={{ background: "linear-gradient(135deg, #1A1A1A 0%, #2d1010 60%, #1A1A1A 100%)" }}
          >
            {/* Header row */}
            <div className="flex items-center gap-4 mb-5">
              {/* Truck SVG icon in a red ring */}
              <div
                className="shrink-0 flex items-center justify-center w-12 h-12 rounded-full"
                style={{ background: "rgba(139,26,26,0.25)", border: "1.5px solid rgba(139,26,26,0.6)" }}
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="#F5A500" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 3h15v13H1z" />
                  <path d="M16 8h4l3 4v4h-7V8z" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </div>

              <div>
                <p className="text-[10px] font-inter font-bold tracking-[0.18em] uppercase mb-0.5"
                  style={{ color: "#F5A500" }}>
                  Trailer Services
                </p>
                <h2 className="font-oswald text-lg sm:text-xl font-bold text-white leading-tight"
                  style={{ fontFamily: "var(--font-oswald), Oswald, sans-serif" }}>
                  Trailers Available — Inside &amp; Outside West Bengal
                </h2>
              </div>
            </div>

            {/* Divider */}
            <div className="mb-5 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />

            {/* Body text */}
            <p className="font-inter text-sm leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.72)" }}>
              We offer heavy-duty trailers on <span className="text-white font-semibold">rental &amp; contractual basis</span> for
              transporting heavy machinery, equipment, and oversized cargo. Our fleet operates
              seamlessly across West Bengal and throughout India — wherever your project demands.
            </p>

            {/* Stat chips */}
            <div className="flex flex-wrap gap-2 mb-5">
              {[
                { icon: "📍", label: "Pan West Bengal Coverage" },
                { icon: "🛣️",  label: "All-India Routes Available" },
                { icon: "📦", label: "Heavy Machinery Transport" },
                { icon: "🤝", label: "Rental & Contractual" },
              ].map(({ icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-inter text-xs font-medium"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "rgba(255,255,255,0.85)",
                  }}
                >
                  <span>{icon}</span>
                  {label}
                </span>
              ))}
            </div>

            {/* CTA note */}
            <p className="font-inter text-xs" style={{ color: "rgba(245,165,0,0.85)" }}>
              ✆ &nbsp;Call or WhatsApp us to confirm trailer availability, route &amp; pricing.
            </p>
          </div>
        </div>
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
