import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WA_LINK = "https://wa.me/923066785555?text=Hi%2C%20I%20want%20to%20order%20from%20Capperi%20Pizza";

const categories = [
  { id: "deals", label: "🔥 Deals", emoji: "🔥" },
  { id: "pizza", label: "🍕 Pizza", emoji: "🍕" },
  { id: "broast", label: "🍗 Broast", emoji: "🍗" },
  { id: "burgers", label: "🍔 Burgers", emoji: "🍔" },
  { id: "wings", label: "🍖 Wings", emoji: "🍖" },
  { id: "pasta", label: "🍝 Pasta", emoji: "🍝" },
  { id: "fries", label: "🍟 Fries", emoji: "🍟" },
  { id: "rolls", label: "🌯 Rolls", emoji: "🌯" },
  { id: "extras", label: "🧀 Extras", emoji: "🧀" },
  { id: "drinks", label: "🥤 Drinks", emoji: "🥤" },
];

const menuData: Record<string, {
  title: string;
  description: string;
  image: string;
  items: { name: string; desc?: string; price: string }[];
}> = {
  deals: {
    title: "Pizza Deals",
    description: "Best value combos for every appetite",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800&h=500&fit=crop",
    items: [
      { name: "Deal 01", desc: "2 Small Pizza + F1 Pasta + Drink 500ml", price: "Rs. 1,540" },
      { name: "Deal 02", desc: "1 Med Special Pizza + Drink 500ml", price: "Rs. 1,280" },
      { name: "Deal 03", desc: "1 Special Pizza (L) + Drink 500ml", price: "Rs. 1,680" },
      { name: "Square Deal", desc: "1 Square Pizza (L) + Drink 1.5ltr", price: "Rs. 2,240" },
      { name: "Chaska", desc: "F1 Pasta + 6 Wings (Oven Baked) + Drink 500ml", price: "Rs. 1,050" },
      { name: "Twins", desc: "2 Special Pizza (L) + Drink 1.5ltr", price: "Rs. 3,270" },
      { name: "Super", desc: "3 Special Pizza (L) + 2 Drink 1.5ltr", price: "Rs. 4,990" },
      { name: "Royal", desc: "2 Special Pizza (L) + 12 Pcs Oven Wings + Drink 1.5ltr", price: "Rs. 3,990" },
    ],
  },
  pizza: {
    title: "Our Pizzas",
    description: "Stone-baked with the finest ingredients",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=500&fit=crop",
    items: [
      { name: "Special Pizza", desc: "Capperi Special / Super Supreme / Bone Fire / Peri Peri — S / M / L", price: "Rs. 520 / 1,220 / 1,590" },
      { name: "Traditional", desc: "Chicken Tikka / Chicken Fajita / Hot N Spice / Cheese Lover — S / M / L", price: "Rs. 460 / 1,440+" },
      { name: "Stuff Crust (Round)", desc: "Kabab / Chicken & Cheese / Cheese Stuffer / Cheese & Sauce — M / L", price: "Rs. 1,429 / 1,970" },
      { name: "Stuff Crust (Square)", desc: "All stuffed crust varieties — M / L", price: "Rs. 1,630 / 2,360" },
      { name: "Square Pizza", desc: "Classic square cut — S / M / L", price: "Rs. 640 / 1,440 / 2,140" },
      { name: "Crown Crust", desc: "Premium crown crust pizza", price: "Rs. 1,890" },
      { name: "Bihari Kebab & Malai Boti (Round)", desc: "M / L", price: "Rs. 1,340 / 1,720" },
      { name: "Bihari Kebab & Malai Boti (Square)", desc: "M / L", price: "Rs. 1,550 / 2,260" },
      { name: "Calzone", desc: "Capperi signature calzone", price: "Rs. 920" },
    ],
  },
  broast: {
    title: "Injected Chicken Broast",
    description: "Juicy injected broast served with fries",
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&h=500&fit=crop",
    items: [
      { name: "Broast 2 Pcs", desc: "Served with fries", price: "Rs. 750" },
      { name: "Broast 4 Pcs", desc: "Served with fries", price: "Rs. 1,400" },
      { name: "Broast 8 Pcs", desc: "Family platter with fries", price: "Rs. 2,700" },
    ],
  },
  burgers: {
    title: "Burgers & Wraps",
    description: "Loaded burgers stacked to perfection",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=500&fit=crop",
    items: [
      { name: "Fish Burger", desc: "Crispy fish fillet with special sauce", price: "Rs. 470" },
      { name: "Grill Burger", desc: "Flame-grilled chicken patty with toppings", price: "Rs. 630" },
      { name: "Grill Wrap", desc: "Grilled chicken wrap with garlic sauce", price: "Rs. 900" },
      { name: "Cheese Stick (4 Pcs)", desc: "Golden fried mozzarella sticks", price: "Rs. 480" },
      { name: "Kabob Stick (4 Pcs)", desc: "Spiced kabob sticks", price: "Rs. 500" },
    ],
  },
  wings: {
    title: "Chicken Wings",
    description: "Crispy wings — oven baked or hot & spicy",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800&h=500&fit=crop",
    items: [
      { name: "Oven Baked Wings — 6 Pcs", desc: "Perfectly baked, golden & juicy", price: "Rs. 360" },
      { name: "Oven Baked Wings — 12 Pcs", desc: "Perfectly baked, golden & juicy", price: "Rs. 720" },
      { name: "Hot Wings — 6 Pcs", desc: "Fiery hot sauce tossed wings", price: "Rs. 490" },
      { name: "Hot Wings — 12 Pcs", desc: "Fiery hot sauce tossed wings", price: "Rs. 780" },
    ],
  },
  pasta: {
    title: "Pasta",
    description: "Creamy and spicy pasta, cooked fresh",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=500&fit=crop",
    items: [
      { name: "Zinger Crunchy Pasta", desc: "Half / Full", price: "Rs. 500 / 920" },
      { name: "Crunchy Pasta", desc: "Half / Full", price: "Rs. 500 / 750" },
      { name: "Capperi Special Pasta", desc: "Half / Full", price: "Rs. 500 / 750" },
      { name: "Flaming Pasta", desc: "Half / Full", price: "Rs. 500 / 700" },
    ],
  },
  fries: {
    title: "Fries",
    description: "Crispy fries with exciting toppings",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&h=500&fit=crop",
    items: [
      { name: "Loaded Fries", desc: "Topped with cheese, jalapeños & sauce", price: "Rs. 660" },
      { name: "Mayo Fries", desc: "Crispy fries with creamy mayo", price: "Rs. 440" },
      { name: "Plat Fries", desc: "Classic salted fries", price: "Rs. 300" },
      { name: "Pizza Fries", desc: "Fries loaded with pizza toppings", price: "Rs. 370" },
    ],
  },
  rolls: {
    title: "Spin Rolls & Sandwiches",
    description: "Stuffed rolls and crispy sandwiches",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&h=500&fit=crop",
    items: [
      { name: "Chicken Roll", desc: "Crispy chicken in soft bread roll", price: "Rs. 580" },
      { name: "Hot Peri Roll", desc: "Spicy peri peri chicken roll", price: "Rs. 580" },
      { name: "Malai Boti Roll", desc: "Tender malai boti in roll", price: "Rs. 830" },
      { name: "Capperi Sandwich", desc: "Signature loaded chicken sandwich", price: "Rs. 780" },
      { name: "Crispy Sandwich", desc: "Golden crispy chicken sandwich", price: "Rs. 530" },
    ],
  },
  extras: {
    title: "Desserts & Extras",
    description: "Sweet endings to your meal",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&h=500&fit=crop",
    items: [
      { name: "Brownie", desc: "Warm chocolate brownie", price: "Rs. 330" },
      { name: "Night Dream", desc: "Signature Capperi dessert", price: "Rs. 600" },
      { name: "Dip Sauce", desc: "Extra dipping sauce", price: "Rs. 105" },
    ],
  },
  drinks: {
    title: "Drinks",
    description: "Cool beverages to complete your meal",
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800&h=500&fit=crop",
    items: [
      { name: "Regular Drink", price: "Rs. 100" },
      { name: "Drink 500ml", price: "Rs. 130" },
      { name: "Drink 1 Ltr", price: "Rs. 170" },
      { name: "Drink 1.5 Ltr", price: "Rs. 230" },
      { name: "Mineral Water (Small)", price: "Rs. 80" },
      { name: "Mineral Water (Large)", price: "Rs. 120" },
    ],
  },
};

export function Menu() {
  const [active, setActive] = useState("deals");
  const current = menuData[active];

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold uppercase tracking-widest mb-4">
            Our Menu
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            What We Serve 🍕
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full mb-4" />
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            From hot pizzas to crispy broast — everything cooked fresh, delivered fast.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-10 scrollbar-hide justify-start md:flex-wrap md:justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
                active === cat.id
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105"
                  : "bg-card text-foreground border-border hover:border-primary/40 hover:text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Category Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {/* Category hero banner */}
            <div className="relative rounded-2xl overflow-hidden mb-8 h-52 md:h-64">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center px-8">
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-white drop-shadow-md">
                  {current.title}
                </h3>
                <p className="text-white/80 mt-1 text-base">{current.description}</p>
              </div>
            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {current.items.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="bg-card border border-border rounded-xl p-5 flex items-start justify-between gap-3 hover:border-primary/30 hover:shadow-md transition-all duration-200 group"
                >
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-foreground text-base group-hover:text-primary transition-colors">
                      {item.name}
                    </h4>
                    {item.desc && (
                      <p className="text-muted-foreground text-sm mt-1 leading-snug">{item.desc}</p>
                    )}
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <span className="font-bold text-primary text-sm whitespace-nowrap">{item.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Order CTA below menu */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4 text-base">Seen something you like?</p>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#25D366] text-white font-bold text-lg shadow-lg shadow-[#25D366]/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
          >
            <MessageCircle className="w-5 h-5" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
