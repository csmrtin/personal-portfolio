import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HorizontalScroll from "@/components/HorizontalScroll";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-background min-h-screen w-full selection:bg-blue-500/30">
      <Hero />
      <Features />
      <HorizontalScroll />
      <Footer />
    </main>
  );
}
