import { useState, useEffect } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm border-border/50 py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn(
            "relative flex items-center justify-center rounded-full transition-all duration-300",
            scrolled
              ? "w-12 h-12 md:w-14 md:h-14 bg-primary shadow-lg shadow-primary/30"
              : "w-14 h-14 md:w-16 md:h-16 bg-white/15 backdrop-blur-md shadow-xl"
          )}>
            <img 
              src={`${import.meta.env.BASE_URL}images/logo.png`} 
              alt="Capperi Pizza Logo" 
              className="w-8 h-8 md:w-10 md:h-10 object-contain drop-shadow-sm"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className={cn(
              "font-serif font-extrabold text-2xl md:text-3xl tracking-tight transition-colors duration-300",
              scrolled ? "text-primary" : "text-white drop-shadow-lg"
            )}>
              Capperi
            </span>
            <span className={cn(
              "font-sans font-semibold text-xs md:text-sm uppercase tracking-[0.2em] transition-colors duration-300 -mt-0.5",
              scrolled ? "text-foreground/60" : "text-secondary drop-shadow-md"
            )}>
              Pizza
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="tel:+923066785555"
            className={cn(
              "hidden sm:flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-200 hover:-translate-y-0.5",
              scrolled 
                ? "text-foreground hover:bg-muted" 
                : "text-white hover:bg-white/20 backdrop-blur-sm"
            )}
          >
            <Phone className="w-4 h-4" />
            <span>0306 6785555</span>
          </a>
          
          <a
            href="https://wa.me/923066785555?text=Hi%2C%20I%20want%20to%20order%20from%20Capperi%20Pizza"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold bg-[#25D366] text-white shadow-lg shadow-[#25D366]/20 hover:shadow-xl hover:shadow-[#25D366]/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="hidden sm:inline">Order Now</span>
            <span className="sm:hidden">Order</span>
          </a>
        </div>
      </div>
    </header>
  );
}
