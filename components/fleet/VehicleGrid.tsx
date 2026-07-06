import { VehicleCategory } from "@/lib/vehicles-data";
import { VehicleCard } from "./VehicleCard";

interface VehicleGridProps {
  vehicles: VehicleCategory[];
  onSelectVehicle: (id: string) => void;
}

export function VehicleGrid({ vehicles, onSelectVehicle }: VehicleGridProps) {
  if (vehicles.length === 0) {
    return (
      <div className="col-span-full py-16 text-center text-brand-steel font-inter">
        No vehicles found in this category.
      </div>
    );
  }

  return (
    <div
      className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      role="list"
      aria-label="Fleet vehicles"
    >
      {vehicles.map((vehicle, index) => (
        <div key={vehicle.id} role="listitem">
          <VehicleCard
            vehicle={vehicle}
            onClick={onSelectVehicle}
            // First row: eager load. 1 col mobile → 1st card; 2 col → first 2; 3 col → first 3; 4 col → first 4
            priority={index < 4}
          />
        </div>
      ))}
    </div>
  );
}
