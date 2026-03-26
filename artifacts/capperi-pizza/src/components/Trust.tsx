import { Star, Clock, ShieldCheck, ThumbsUp } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Ahmed Raza",
    quote: "Best pizza in Faisalabad! The crust is perfectly baked and the toppings are always generous and fresh.",
    rating: 5,
  },
  {
    name: "Sara Khan",
    quote: "Super fast delivery even late at night. Their loaded chicken pizza is an absolute must-try.",
    rating: 5,
  },
  {
    name: "Usman Ali",
    quote: "Great taste and very affordable. My go-to place for weekend family dinners.",
    rating: 4,
  }
];

export function Trust() {
  return (
    <section className="py-20 bg-background border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Rating Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-1 text-secondary mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-current" />
            ))}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Rated 4.4 ⭐ by 30+ Happy Customers
          </h2>
          <p className="text-muted-foreground text-lg">Don't just take our word for it.</p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-card p-8 rounded-2xl shadow-lg shadow-black/5 border border-border/50 hover:shadow-xl hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4 text-secondary">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-foreground font-medium mb-6 italic">"{t.quote}"</p>
              <p className="text-sm text-muted-foreground font-semibold uppercase tracking-wider">{t.name}</p>
            </motion.div>
          ))}
        </div>

        {/* Mini Features Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center border-t border-border pt-12">
          {[
            { icon: Clock, text: "Fast Delivery" },
            { icon: ShieldCheck, text: "Fresh Ingredients" },
            { icon: ThumbsUp, text: "100% Halal" },
            { icon: Star, text: "Top Rated" },
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <feature.icon className="w-6 h-6" />
              </div>
              <span className="font-semibold text-foreground">{feature.text}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
