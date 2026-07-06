import { Phone, MessageCircle, MapPin } from "lucide-react";

const PHONE_PRIMARY   = "+91 99035 38451";
const PHONE_HREF      = "tel:+919903538451";
const WHATSAPP_NUMBER = "919903538451";
const WHATSAPP_MSG    = encodeURIComponent(
  "Hello! I'm interested in hiring construction equipment from Maa Transports. Please share availability and rates."
);
const ADDRESS = "Your City, State, India — [Add full address]";

export function Footer() {
  return (
    <footer
      className="mt-0 border-t border-brand-border"
      style={{ backgroundColor: "#1A1A1A" }}
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand column */}
          <div className="sm:col-span-1">
            <p
              className="font-oswald text-2xl font-bold text-white mb-2"
              style={{ fontFamily: "var(--font-oswald), Oswald, sans-serif" }}
            >
              Maa{" "}
              <span style={{ color: "#F5A500" }}>Transports</span>
            </p>
            <p className="text-sm text-white/50 font-inter leading-relaxed max-w-xs">
              Heavy construction equipment for contractors — available for hire
              across the region.
            </p>
          </div>

          {/* Call column */}
          <div>
            <h2
              className="text-xs font-inter font-bold tracking-widest uppercase mb-4"
              style={{ color: "#F5A500" }}
            >
              Call Us
            </h2>
            <a
              href={PHONE_HREF}
              className="flex items-center gap-3 text-white/80 hover:text-white transition-colors duration-150 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber rounded mb-2"
            >
              <Phone
                className="w-4 h-4 flex-none"
                style={{ color: "#8B1A1A" }}
                aria-hidden="true"
              />
              <span className="font-inter text-sm">{PHONE_PRIMARY}</span>
            </a>
          </div>

          {/* WhatsApp + Address column */}
          <div>
            <h2
              className="text-xs font-inter font-bold tracking-widest uppercase mb-4"
              style={{ color: "#F5A500" }}
            >
              Contact
            </h2>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white/80 hover:text-white transition-colors duration-150 mb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber rounded"
            >
              <MessageCircle
                className="w-4 h-4 flex-none"
                style={{ color: "#25D366" }}
                aria-hidden="true"
              />
              <span className="font-inter text-sm">{PHONE_PRIMARY}</span>
            </a>

            <div className="flex items-start gap-3 text-white/50">
              <MapPin
                className="w-4 h-4 flex-none mt-0.5"
                style={{ color: "#8B1A1A" }}
                aria-hidden="true"
              />
              <span className="font-inter text-sm leading-relaxed">{ADDRESS}</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/30 font-inter">
            © {new Date().getFullYear()} Maa Transports. All rights reserved.
          </p>
          <p className="text-xs text-white/20 font-inter">
            Enquiry by call or WhatsApp only — no online booking.
          </p>
        </div>
      </div>
    </footer>
  );
}
