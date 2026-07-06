"use client";

import { useState } from "react";
import Image from "next/image";
import { VehicleCategory } from "@/lib/vehicles-data";
import { VehicleImageFallback } from "./VehicleImageFallback";
import { cn } from "@/lib/utils";

interface VehicleCardProps {
  vehicle: VehicleCategory;
  onClick: (id: string) => void;
  priority?: boolean; // true for first row cards — no lazy-load
}

export function VehicleCard({ vehicle, onClick, priority = false }: VehicleCardProps) {
  const [imageError, setImageError] = useState(false);

  const handleClick = () => onClick(vehicle.id);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick(vehicle.id);
    }
  };

  return (
    <article
      className={cn(
        "group relative bg-white rounded-xl overflow-hidden",
        "border border-brand-border",
        "cursor-pointer select-none",
        "transition-all duration-200 ease-out",
        "hover:-translate-y-1 hover:shadow-xl hover:shadow-black/12",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber focus-visible:ring-offset-2"
      )}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${vehicle.name}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {/* Cover image — 4:3 aspect ratio */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
        {imageError ? (
          <VehicleImageFallback vehicleId={vehicle.id} vehicleName={vehicle.name} />
        ) : (
          <Image
            src={vehicle.coverImage}
            alt={`MAA Transport ${vehicle.name}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            loading={priority ? "eager" : "lazy"}
            priority={priority}
            onError={() => setImageError(true)}
            unoptimized
          />
        )}

        {/* Group badge overlay */}
        <div className="absolute top-3 left-3">
          <span
            className={cn(
              "px-2 py-0.5 text-[9px] font-inter font-bold tracking-widest uppercase",
              "rounded bg-black/60 text-white/80 backdrop-blur-sm"
            )}
          >
            {vehicle.group}
          </span>
        </div>

        {/* Hover gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      </div>

      {/* Card footer */}
      <div className="px-4 py-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3
            className="font-oswald text-lg font-semibold leading-tight text-brand-charcoal truncate"
            style={{ fontFamily: "var(--font-oswald), Oswald, sans-serif" }}
          >
            {vehicle.name}
          </h3>
          <p className="mt-0.5 text-xs text-brand-steel font-inter truncate">
            {vehicle.shortTag}
          </p>
        </div>

        {/* Amber arrow indicator */}
        <div
          className="flex-none mt-0.5 w-7 h-7 rounded-full bg-brand-amber/10 flex items-center justify-center transition-colors duration-150 group-hover:bg-brand-amber"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 16 16"
            className="w-3.5 h-3.5 text-brand-amber group-hover:text-white transition-colors duration-150"
            fill="none"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </article>
  );
}
