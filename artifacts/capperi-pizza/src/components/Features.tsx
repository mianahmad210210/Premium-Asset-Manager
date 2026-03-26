import { motion } from "framer-motion";
import { Zap, ChefHat, Heart, MapPin } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Fast Delivery (11 AM – 3 AM)",
    description: "Late night cravings? We've got you covered. Piping hot pizza delivered to your doorstep till 3 AM."
  },
  {
    icon: ChefHat,
    title: "Fresh & Hygienic",
    description: "Prepared daily with premium flour, fresh local vegetables, and top-tier halal meats in a spotless kitchen."
  },
  {
    icon: Heart,
    title: "Affordable Pricing",
    description: "Premium taste doesn't have to break the bank. Enjoy high-quality meals at prices your wallet will love."
  },
  {
    icon: MapPin,
    title: "Local Favorite",
    description: "Proudly serving Faisalabad. Conveniently located on Main Boulevard, W Canal Rd for easy pickup."
  }
];

export function Features() {
  return (
    <section className="py-24 bg-[#F5EFE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Choose Capperi?</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We believe in quality without compromise. Here is why pizza lovers in Faisalabad keep coming back to us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-card rounded-2xl p-8 shadow-md shadow-black/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary-foreground mb-6 group-hover:scale-110 group-hover:bg-secondary transition-all duration-300">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
