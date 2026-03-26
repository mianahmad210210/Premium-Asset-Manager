import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] md:min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* landing page hero scenic pizza background */}
        <img
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1600&h=1200&fit=crop"
          alt="Fresh Hot Pizza"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-secondary/90 text-secondary-foreground font-semibold text-sm mb-6 tracking-wide uppercase">
            Faisalabad's Finest
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold font-serif mb-6 leading-tight drop-shadow-lg">
            Fresh, Hot Pizza <br className="hidden sm:block" />
            <span className="text-secondary">Delivered Fast</span> 🍕
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Order your favorite pizza from Capperi – stone-baked perfection ready in minutes. Open daily from 11 AM to 3 AM.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/923066785555?text=Hi%2C%20I%20want%20to%20order%20from%20Capperi%20Pizza"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg bg-[#25D366] text-white shadow-xl shadow-[#25D366]/20 hover:shadow-2xl hover:shadow-[#25D366]/40 hover:-translate-y-1 active:translate-y-0 transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6" />
              Order on WhatsApp
              <ArrowRight className="w-5 h-5 ml-1 opacity-70" />
            </a>
            
            <a
              href="tel:+923066785555"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:-translate-y-1 active:translate-y-0 transition-all duration-300"
            >
              <Phone className="w-6 h-6" />
              Call 0306 6785555
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Bottom decorative wave/fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}
