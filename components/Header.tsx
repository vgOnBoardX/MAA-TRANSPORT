"use client";

import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const PHONE_PRIMARY   = "+91 99035 38451";
const PHONE_HREF      = "tel:+919903538451";
const WHATSAPP_NUMBER = "919903538451";
const WHATSAPP_MSG    = encodeURIComponent(
  "Hello! I'm interested in hiring construction equipment from Maa Transports. Please share availability and rates."
);

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full transition-all duration-200",
        scrolled
          ? "backdrop-blur-md border-b border-brand-border shadow-sm"
          : "border-b border-brand-border"
      )}
      style={{ backgroundColor: "#D0D2D4" }}
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo + brand name */}
        <a
          href="/"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber rounded"
          aria-label="MAA Transport — Home"
        >
          <div className="relative w-14 h-14 flex-none">
            <Image
              src="/logo.png"
              alt="MAA Transport logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className="font-oswald text-xl font-bold text-brand-charcoal group-hover:text-brand-red transition-colors duration-150"
              style={{ fontFamily: "var(--font-oswald), Oswald, sans-serif" }}
            >
              Maa{" "}
              <span style={{ color: "#F5A500" }}>Transports</span>
            </span>
            <span className="text-[9px] font-inter tracking-widest uppercase text-brand-steel">
              Trusted · Timely · Together
            </span>
          </div>
        </a>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          {/* WhatsApp */}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg",
              "font-inter font-semibold text-sm text-white",
              "transition-colors duration-150 hover:opacity-90",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2",
              "shadow-sm active:scale-95"
            )}
            style={{ backgroundColor: "#25D366" }}
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="w-4 h-4 flex-none" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          {/* Click-to-call CTA */}
          <a
            href={PHONE_HREF}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg",
              "font-inter font-semibold text-sm text-white",
              "transition-colors duration-150 hover:opacity-90",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber focus-visible:ring-offset-2",
              "shadow-sm active:scale-95"
            )}
            style={{ backgroundColor: "#8B1A1A" }}
            aria-label={`Call MAA Transport: ${PHONE_PRIMARY}`}
          >
            <Phone className="w-4 h-4 flex-none" aria-hidden="true" />
            <span className="hidden sm:inline">{PHONE_PRIMARY}</span>
            <span className="sm:hidden">Call Us</span>
          </a>
        </div>
      </div>
    </header>
  );
}
