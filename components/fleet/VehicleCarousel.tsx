"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { VehicleImageFallback } from "./VehicleImageFallback";

export interface CarouselSlide {
  image: string;
  label: string;
  alt: string;
  vehicleId: string;
}

interface VehicleCarouselProps {
  slides: CarouselSlide[];
  hasVariants: boolean; // true = show labeled pills; false = hide pills (single-view)
}

export function VehicleCarousel({ slides, hasVariants }: VehicleCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    dragFree: false,
    align: "start",
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});
  const [showArrows, setShowArrows] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Reduced motion check
  const prefersReducedMotion =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  // Keyboard handler for carousel container
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollNext();
    }
  };

  const handleImageError = (index: number) => {
    setImageErrors((prev) => ({ ...prev, [index]: true }));
  };

  return (
    <div className="relative w-full select-none">
      {/* Embla viewport */}
      <div
        ref={containerRef}
        className="relative group"
        onMouseEnter={() => setShowArrows(true)}
        onMouseLeave={() => setShowArrows(false)}
      >
        <div
          className="overflow-hidden rounded-t-none"
          ref={emblaRef}
          role="region"
          aria-label={`Vehicle photo carousel — ${slides.length} slide${slides.length !== 1 ? "s" : ""}`}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          <div className="embla__container flex">
            {slides.map((slide, index) => (
              <div
                key={slide.label + index}
                className="relative flex-none w-full"
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${slides.length}: ${slide.label}`}
                aria-hidden={index !== selectedIndex}
              >
                {imageErrors[index] ? (
                  <VehicleImageFallback
                    vehicleId={slide.vehicleId}
                    vehicleName={slide.alt}
                    variant="panel"
                  />
                ) : (
                  <div className="relative aspect-[4/3] w-full bg-zinc-900">
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 45vw"
                      priority={index === 0}
                      onError={() => handleImageError(index)}
                      unoptimized
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Prev/Next arrows — fade in on hover (desktop only) */}
        {slides.length > 1 && (
          <>
            <button
              onClick={scrollPrev}
              className={cn(
                "absolute left-3 top-1/2 -translate-y-1/2 z-10",
                "w-10 h-10 rounded-full bg-black/60 text-white",
                "flex items-center justify-center",
                "transition-opacity duration-200 hover:bg-brand-red",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber",
                prefersReducedMotion
                  ? "opacity-100"
                  : showArrows
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none",
                "hidden md:flex"
              )}
              aria-label="Previous slide"
              disabled={selectedIndex === 0}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 z-10",
                "w-10 h-10 rounded-full bg-black/60 text-white",
                "flex items-center justify-center",
                "transition-opacity duration-200 hover:bg-brand-red",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber",
                prefersReducedMotion
                  ? "opacity-100"
                  : showArrows
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none",
                "hidden md:flex"
              )}
              aria-label="Next slide"
              disabled={selectedIndex === slides.length - 1}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Variant pills — only if vehicle has named variants */}
      {hasVariants && slides.length > 1 && (
        <div
          className="flex flex-wrap gap-2 px-4 pt-3 pb-1"
          role="tablist"
          aria-label="Select variant"
        >
          {slides.map((slide, index) => (
            <button
              key={slide.label}
              role="tab"
              aria-selected={index === selectedIndex}
              aria-controls={`slide-${index}`}
              onClick={() => scrollTo(index)}
              className={cn(
                "px-3 py-1 text-xs font-inter font-medium rounded-full border transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber",
                index === selectedIndex
                  ? "bg-brand-red border-brand-red text-white"
                  : "bg-transparent border-brand-border text-brand-steel hover:border-brand-red hover:text-brand-red"
              )}
            >
              {slide.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
