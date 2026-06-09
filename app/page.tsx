// app/page.tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SignatureDishes from "@/components/SignatureDishes";
import MenuSection from "@/components/MenuSection";
import Gallery from "@/components/Gallery";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] overflow-x-hidden">
      <Navbar />
      <Hero />
      <SignatureDishes />
      <MenuSection />
      <Gallery />

      {/* Spacer for next sections */}
      <div className="h-32" />
    </main>
  );
}