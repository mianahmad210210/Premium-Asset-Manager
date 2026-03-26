import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Menu } from "@/components/Menu";
import { Trust } from "@/components/Trust";
import { Features } from "@/components/Features";
import { CtaSection } from "@/components/CtaSection";
import { Location } from "@/components/Location";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { CartBar } from "@/components/CartBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-primary/20 selection:text-primary pb-16">
      <Header />
      <Hero />
      <Menu />
      <Trust />
      <Features />
      <CtaSection />
      <Location />
      <Footer />
      <CartBar />
      <FloatingActions />
    </main>
  );
}
