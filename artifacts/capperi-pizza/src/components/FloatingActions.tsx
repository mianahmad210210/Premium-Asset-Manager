import { Phone, MessageCircle } from "lucide-react";

const WA_LINK = "https://wa.me/923066785555?text=Hi%2C%20I%20want%20to%20order%20from%20Capperi%20Pizza";

export function FloatingActions() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 flex h-16 shadow-[0_-4px_24px_rgba(0,0,0,0.12)]">
      {/* Call Now */}
      <a
        href="tel:+923066785555"
        className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-bold text-sm hover:bg-primary/90 active:scale-95 transition-all duration-150"
      >
        <Phone className="w-5 h-5 fill-white" />
        <span>Call Now</span>
      </a>

      {/* Divider */}
      <div className="w-0.5 bg-white/30" />

      {/* WhatsApp */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold text-sm hover:bg-[#1da355] active:scale-95 transition-all duration-150"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
