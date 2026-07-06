import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FleetGallerySection } from "@/components/fleet/FleetGallerySection";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <FleetGallerySection />
      </main>
      <Footer />
    </div>
  );
}
