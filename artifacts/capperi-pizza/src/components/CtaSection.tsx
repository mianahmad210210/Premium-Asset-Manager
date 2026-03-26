import { MessageCircle, Phone } from "lucide-react";
import { motion } from "framer-motion";

export function CtaSection() {
  return (
    <section className="relative py-24 bg-primary overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/4 w-[400px] h-[400px] rounded-full bg-black/10 blur-3xl pointer-events-none" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 drop-shadow-sm">
            Ready to Order Your Favorite Pizza?
          </h2>
          <p className="text-xl text-white/90 mb-10 font-light">
            Skip the line. Order directly via WhatsApp and enjoy fast, hot delivery.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <a
              href="https://wa.me/923066785555?text=Hi%2C%20I%20want%20to%20order%20from%20Capperi%20Pizza"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg bg-[#25D366] text-white shadow-xl hover:shadow-2xl hover:bg-[#20bd5a] hover:-translate-y-1 active:translate-y-0 transition-all duration-300"
            >
              <MessageCircle className="w-6 h-6" />
              Order on WhatsApp
            </a>
            
            <a
              href="tel:+923066785555"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white hover:-translate-y-1 active:translate-y-0 transition-all duration-300"
            >
              <Phone className="w-6 h-6" />
              Call Us Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
