import { MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down 300px
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Floating WhatsApp Button (Desktop & Mobile) */}
      <a
        href="https://wa.me/923066785555?text=Hi%2C%20I%20want%20to%20order%20from%20Capperi%20Pizza"
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "fixed bottom-6 right-6 z-50 p-4 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          visible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none",
          // Add extra bottom margin on mobile to avoid overlapping the bottom bar
          "md:bottom-8 md:right-8 pb-4 mb-16 md:mb-0"
        )}
        aria-label="Order on WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
      </a>

      {/* Floating Call Bar (Mobile Only) */}
      <div 
        className={cn(
          "md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-t border-border p-3 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] transition-transform duration-300",
          visible ? "translate-y-0" : "translate-y-full"
        )}
      >
        <a
          href="tel:+923066785555"
          className="flex items-center justify-center gap-2 w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg shadow-primary/20 active:scale-[0.98] transition-all"
        >
          <Phone className="w-5 h-5 fill-current" />
          Call Now
        </a>
      </div>
    </>
  );
}
