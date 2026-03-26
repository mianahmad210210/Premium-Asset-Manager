import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Trust } from "@/components/Trust";
import { Menu } from "@/components/Menu";
import { Features } from "@/components/Features";
import { CtaSection } from "@/components/CtaSection";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary/20 selection:text-primary">
      <Header />
      <Hero />
      <Trust />
      <Menu />
      <Features />
      <CtaSection />
      <Location />
      <Footer />
      <FloatingActions />
    </main>
  );
}
