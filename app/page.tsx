// app/page.tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SignatureDishes from "@/components/SignatureDishes";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] overflow-x-hidden">
      <Navbar />
      <Hero />
      <SignatureDishes />

      {/* Spacer for now */}
      <div className="h-32" />
    </main>
  );
}