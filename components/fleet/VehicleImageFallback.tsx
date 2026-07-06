"use client";

import { getVehicleIcon } from "./vehicle-icons";

interface VehicleImageFallbackProps {
  vehicleId: string;
  vehicleName: string;
  /** "card" = compact 4:3 placeholder; "panel" = taller panel placeholder */
  variant?: "card" | "panel";
}

export function VehicleImageFallback({
  vehicleId,
  vehicleName,
  variant = "card",
}: VehicleImageFallbackProps) {
  const Icon = getVehicleIcon(vehicleId);
  const isPanel = variant === "panel";

  return (
    <div
      className={`relative flex flex-col items-center justify-center w-full ${
        isPanel ? "h-full min-h-[220px]" : "aspect-[4/3]"
      }`}
      style={{
        background:
          "radial-gradient(ellipse at 60% 40%, #2a0a0a 0%, #1a1a1a 60%, #111111 100%)",
      }}
      aria-label={`${vehicleName} — photo coming soon`}
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(255,255,255,0.08) 24px, rgba(255,255,255,0.08) 25px), repeating-linear-gradient(90deg, transparent, transparent 24px, rgba(255,255,255,0.08) 24px, rgba(255,255,255,0.08) 25px)",
        }}
      />

      {/* Icon */}
      <Icon
        className={`${isPanel ? "w-28 h-20" : "w-20 h-14"} text-red-900/60 relative z-10`}
      />

      {/* Label */}
      <p
        className="mt-3 text-xs font-inter text-white/30 tracking-widest uppercase relative z-10"
        aria-hidden="true"
      >
        Photo coming soon
      </p>
    </div>
  );
}
