import { useState, useEffect } from "react";
import { Phone, MessageCircle, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

function PizzaLogo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FF7043" />
          <stop offset="100%" stopColor="#B71C1C" />
        </radialGradient>
        <radialGradient id="shine" cx="35%" cy="30%" r="50%">
          <stop offset="0%" stopColor="white" stopOpacity="0.25" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Outer glow ring */}
      <circle cx="22" cy="22" r="21" fill="url(#bg)" />
      <circle cx="22" cy="22" r="21" fill="url(#shine)" />
      {/* Pizza slice shape */}
      <path d="M22 8 L8 34 Q22 40 36 34 Z" fill="white" opacity="0.92" />
      {/* Crust arc */}
      <path d="M8 34 Q22 40.5 36 34" stroke="#FFC107" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      {/* Sauce layer */}
      <path d="M22 11 L9.5 33 Q22 38.5 34.5 33 Z" fill="#FF5722" opacity="0.22" />
      {/* Pepperoni */}
      <circle cx="22" cy="24" r="3" fill="#C62828" opacity="0.88" />
      <circle cx="15.5" cy="30" r="2.3" fill="#C62828" opacity="0.88" />
      <circle cx="28.5" cy="30" r="2.3" fill="#C62828" opacity="0.88" />
      {/* Cheese highlight dots */}
      <circle cx="19" cy="17" r="1.4" fill="white" opacity="0.55" />
      <circle cx="25" cy="19" r="1.1" fill="white" opacity="0.45" />
      {/* Sparkle star top-right */}
      <path d="M34 7 L35 10 L38 11 L35 12 L34 15 L33 12 L30 11 L33 10 Z" fill="#FFC107" opacity="0.9" />
    </svg>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-md border-border/50 py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">

        {/* ── LOGO ── */}
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <div className={cn("transition-all duration-300 drop-shadow-lg", scrolled ? "scale-90" : "scale-100")}>
            <PizzaLogo size={scrolled ? 40 : 48} />
          </div>
          <div className="flex flex-col leading-none">
            <span className={cn(
              "font-serif font-black tracking-tight transition-all duration-300 leading-none",
              scrolled ? "text-xl md:text-2xl text-primary" : "text-2xl md:text-3xl text-white drop-shadow-lg"
            )}>
              CAPPERI
            </span>
            <span className={cn(
              "font-bold uppercase tracking-[0.25em] transition-all duration-300 leading-none mt-0.5",
              scrolled ? "text-[10px] md:text-xs text-secondary" : "text-[10px] md:text-xs text-secondary drop-shadow-md"
            )}>
              ✦ Pizza ✦
            </span>
          </div>
        </div>

        {/* ── RIGHT ACTIONS ── */}
        <div className="flex items-center gap-2">
          {/* Call — hidden on small mobile */}
          <a
            href="tel:+923066785555"
            className={cn(
              "hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5",
              scrolled
                ? "text-foreground border border-border hover:bg-muted"
                : "text-white border border-white/30 hover:bg-white/15"
            )}
          >
            <Phone className="w-4 h-4" />
            <span className="hidden md:inline">0306 6785555</span>
            <span className="md:hidden">Call</span>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/923066785555?text=Hi%2C%20I%20want%20to%20order%20from%20Capperi%20Pizza"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-semibold bg-[#25D366] text-white shadow-lg shadow-[#25D366]/20 hover:-translate-y-0.5 transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden md:inline">WhatsApp</span>
          </a>

          {/* Cart button */}
          <button
            onClick={scrollToMenu}
            className={cn(
              "relative flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-bold transition-all duration-200 hover:-translate-y-0.5",
              scrolled
                ? "bg-primary text-white shadow-md shadow-primary/25"
                : "bg-white/15 backdrop-blur-sm text-white border border-white/30 hover:bg-white/25"
            )}
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Order</span>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-secondary text-foreground text-[10px] font-black flex items-center justify-center shadow">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
