"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, MessageCircle } from "lucide-react";
import { VehicleCategory } from "@/lib/vehicles-data";
import { VehicleCarousel, CarouselSlide } from "./VehicleCarousel";
import { cn } from "@/lib/utils";

// ⚠️  PLACEHOLDER — replace with real MAA Transport phone number before going live
const PHONE_NUMBER = "+91XXXXXXXXXX";
const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // no + prefix for wa.me

interface VehicleDetailPanelProps {
  vehicle: VehicleCategory | null;
  onClose: () => void;
}

// Framer Motion variants — reduced-motion aware
const panelVariantsDesktop = {
  hidden: { x: "100%", opacity: 0.5 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    x: "100%",
    opacity: 0.5,
    transition: { duration: 0.26, ease: [0.16, 1, 0.3, 1] },
  },
};

const panelVariantsMobile = {
  hidden: { y: "100%", opacity: 0.5 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    y: "100%",
    opacity: 0.5,
    transition: { duration: 0.26, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

// Cross-fade variants for reduced-motion
const crossFadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export function VehicleDetailPanel({ vehicle, onClose }: VehicleDetailPanelProps) {
  const isOpen = vehicle !== null;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Touch/swipe handling for mobile close
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const rmq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsMobile(mq.matches);
    setPrefersReducedMotion(rmq.matches);
    const handleResize = () => setIsMobile(mq.matches);
    mq.addEventListener("change", handleResize);
    return () => mq.removeEventListener("change", handleResize);
  }, []);

  // Focus trap — when panel opens, focus the close button
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => closeButtonRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Esc key handler
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Swipe-down to close on mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    if (deltaY > 80) onClose();
    touchStartY.current = null;
  };

  // Build carousel slides from vehicle data
  const buildSlides = (v: VehicleCategory): CarouselSlide[] => {
    if (v.variants.length > 0) {
      return v.variants.map((variant) => ({
        image: variant.image,
        label: variant.label,
        alt: `MAA Transport ${v.name} — ${variant.label}`,
        vehicleId: v.id,
      }));
    }
    return [
      {
        image: v.coverImage,
        label: v.name,
        alt: `MAA Transport ${v.name}`,
        vehicleId: v.id,
      },
    ];
  };

  const motionVariants = prefersReducedMotion
    ? crossFadeVariants
    : isMobile
    ? panelVariantsMobile
    : panelVariantsDesktop;

  const panelClasses = isMobile
    ? "fixed bottom-0 left-0 right-0 h-[90vh] rounded-t-2xl z-50 bg-white shadow-2xl overflow-y-auto"
    : "fixed top-0 right-0 h-full w-[45vw] min-w-[480px] max-w-[680px] z-50 bg-white shadow-2xl overflow-y-auto";

  return (
    <AnimatePresence>
      {isOpen && vehicle && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            variants={fadeVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key={`panel-${vehicle.id}`}
            ref={panelRef}
            variants={motionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={panelClasses}
            role="dialog"
            aria-modal="true"
            aria-label={`${vehicle.name} details`}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Mobile drag handle */}
            {isMobile && (
              <div className="flex justify-center pt-3 pb-1" aria-hidden="true">
                <div className="w-10 h-1 rounded-full bg-brand-border" />
              </div>
            )}

            {/* Close button */}
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className={cn(
                "absolute top-4 right-4 z-10",
                "w-9 h-9 rounded-full bg-brand-offwhite hover:bg-brand-red hover:text-white",
                "flex items-center justify-center transition-colors duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
              )}
              aria-label="Close panel"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Carousel */}
            <div className="w-full">
              <VehicleCarousel
                slides={buildSlides(vehicle)}
                hasVariants={vehicle.variants.length > 1}
              />
            </div>

            {/* Content */}
            <div className="px-6 py-5 space-y-4">
              {/* Group badge */}
              <span className="inline-block px-2 py-0.5 text-[10px] font-inter font-semibold tracking-widest uppercase rounded border border-brand-amber/60 text-brand-amber bg-brand-amber/5">
                {vehicle.group}
              </span>

              {/* Vehicle name */}
              <h2
                className="font-oswald text-3xl font-bold leading-tight text-brand-charcoal"
                style={{ fontFamily: "var(--font-oswald), Oswald, sans-serif" }}
              >
                {vehicle.name}
              </h2>

              {/* Description */}
              <p className="text-sm text-brand-steel leading-relaxed">
                {vehicle.description}
              </p>

              {/* Specs / Variants */}
              {vehicle.variants.length > 0 && (
                <div className="border-t border-brand-border pt-4">
                  <h3
                    className="text-xs font-inter font-semibold tracking-widest uppercase text-brand-steel mb-3"
                  >
                    Configurations
                  </h3>
                  <div className="space-y-2">
                    {vehicle.variants.map((v) => (
                      <div
                        key={v.id}
                        className="flex items-center justify-between py-2 border-b border-brand-border/60 last:border-0"
                      >
                        <span className="text-sm font-inter font-medium text-brand-charcoal">
                          {v.label}
                        </span>
                        {v.note && (
                          <span className="text-xs text-brand-steel italic">
                            {v.note}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA row */}
              <div className="border-t border-brand-border pt-5 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2",
                    "px-5 py-3 rounded-lg",
                    "bg-brand-red text-white font-inter font-semibold text-sm",
                    "hover:bg-brand-red-700 transition-colors duration-150",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
                  )}
                  style={{ backgroundColor: "#8B1A1A" }}
                >
                  <Phone className="w-4 h-4" />
                  Call to Enquire
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%20am%20interested%20in%20enquiring%20about%20your%20${encodeURIComponent(vehicle.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2",
                    "px-5 py-3 rounded-lg border-2",
                    "border-[#25D366] text-[#25D366] font-inter font-semibold text-sm",
                    "hover:bg-[#25D366] hover:text-white transition-colors duration-150",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
                  )}
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
