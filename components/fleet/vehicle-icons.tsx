"use client";

// Per-category SVG line icons for placeholder fallback.
// Each renders as a muted silhouette inside VehicleImageFallback.

interface IconProps {
  className?: string;
}

export function DumperIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="40" width="60" height="22" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <path d="M8 40 L20 20 L68 20 L68 40" stroke="currentColor" strokeWidth="2.5" />
      <rect x="68" y="32" width="30" height="30" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="26" cy="65" r="8" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="80" cy="65" r="8" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="100" cy="65" r="8" stroke="currentColor" strokeWidth="2.5" />
      <rect x="94" y="36" width="14" height="10" rx="1" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function JCBIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
      <rect x="30" y="42" width="55" height="18" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="55" y="30" width="20" height="14" rx="1" stroke="currentColor" strokeWidth="2.5" />
      <path d="M85 42 L100 30 L110 30 L110 60" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M10 35 L30 42" stroke="currentColor" strokeWidth="2.5" />
      <path d="M10 35 L18 20" stroke="currentColor" strokeWidth="2.5" />
      <rect x="6" y="14" width="14" height="8" rx="1" stroke="currentColor" strokeWidth="2" />
      <circle cx="45" cy="63" r="8" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="70" cy="63" r="8" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function SoilCompactorIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
      <rect x="10" y="28" width="100" height="20" rx="4" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="30" cy="58" rx="16" ry="10" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="90" cy="58" rx="16" ry="10" stroke="currentColor" strokeWidth="2.5" />
      <rect x="44" y="10" width="32" height="22" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="52" y="15" width="16" height="10" rx="1" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function MiniTandemRollerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
      <rect x="20" y="30" width="80" height="16" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="35" cy="58" rx="14" ry="10" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="85" cy="58" rx="14" ry="10" stroke="currentColor" strokeWidth="2.5" />
      <rect x="48" y="14" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function PoclainIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="48" width="60" height="16" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="20" y="30" width="36" height="20" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="26" y="18" width="20" height="14" rx="1" stroke="currentColor" strokeWidth="2.5" />
      {/* Arm */}
      <path d="M56 38 L80 20 L100 26 L90 42 L70 40 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M90 42 L108 50 L104 60 L88 52 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Tracks */}
      <rect x="8" y="62" width="60" height="8" rx="4" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function WaterTankerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
      <ellipse cx="60" cy="40" rx="48" ry="20" stroke="currentColor" strokeWidth="2.5" />
      <rect x="12" y="40" width="96" height="8" rx="0" stroke="currentColor" strokeWidth="0" fill="none" />
      <line x1="12" y1="40" x2="108" y2="40" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="90" y="28" width="18" height="24" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="30" cy="64" r="8" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="60" cy="64" r="8" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="90" cy="64" r="8" stroke="currentColor" strokeWidth="2.5" />
      <line x1="60" y1="20" x2="60" y2="12" stroke="currentColor" strokeWidth="2.5" />
      <line x1="52" y1="12" x2="68" y2="12" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function PaverIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="32" width="104" height="16" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="30" y="16" width="60" height="18" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="44" y="20" width="32" height="10" rx="1" stroke="currentColor" strokeWidth="2" />
      <circle cx="25" cy="58" r="8" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="95" cy="58" r="8" stroke="currentColor" strokeWidth="2.5" />
      {/* Screed */}
      <rect x="4" y="48" width="112" height="6" rx="1" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function TransitMixerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="44" width="50" height="20" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="58" y="34" width="50" height="30" rx="2" stroke="currentColor" strokeWidth="2.5" />
      {/* Drum */}
      <ellipse cx="83" cy="40" rx="20" ry="24" stroke="currentColor" strokeWidth="2.5" />
      <line x1="76" y1="17" x2="68" y2="35" stroke="currentColor" strokeWidth="2" />
      <line x1="90" y1="17" x2="98" y2="35" stroke="currentColor" strokeWidth="2" />
      <rect x="8" y="34" width="18" height="12" rx="1" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="66" r="8" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="96" cy="66" r="8" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function RoadRollerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
      <ellipse cx="35" cy="55" rx="24" ry="16" stroke="currentColor" strokeWidth="2.5" />
      <rect x="59" y="32" width="50" height="22" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="70" y="18" width="28" height="16" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="90" cy="62" r="8" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="108" cy="62" r="8" stroke="currentColor" strokeWidth="2.5" />
      <path d="M59 43 L35 43" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function VibratoryRollerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
      <ellipse cx="30" cy="54" rx="22" ry="16" stroke="currentColor" strokeWidth="2.5" />
      {/* Vibration lines */}
      <line x1="12" y1="46" x2="8" y2="42" stroke="currentColor" strokeWidth="1.5" />
      <line x1="30" y1="38" x2="30" y2="34" stroke="currentColor" strokeWidth="1.5" />
      <line x1="48" y1="46" x2="52" y2="42" stroke="currentColor" strokeWidth="1.5" />
      <rect x="52" y="34" width="56" height="22" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="62" y="20" width="32" height="16" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="82" cy="62" r="8" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="100" cy="62" r="8" stroke="currentColor" strokeWidth="2.5" />
      <path d="M52 45 L30 45" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

const ICON_MAP: Record<string, React.FC<IconProps>> = {
  "dumper": DumperIcon,
  "jcb-backhoe": JCBIcon,
  "soil-compactor": SoilCompactorIcon,
  "mini-tandem-roller": MiniTandemRollerIcon,
  "poclain-excavator": PoclainIcon,
  "water-tanker": WaterTankerIcon,
  "paver": PaverIcon,
  "transit-mixer": TransitMixerIcon,
  "road-roller": RoadRollerIcon,
  "vibratory-roller": VibratoryRollerIcon,
};

export function getVehicleIcon(id: string): React.FC<IconProps> {
  return ICON_MAP[id] ?? DumperIcon;
}
