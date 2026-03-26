import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WA_LINK = "https://wa.me/923066785555?text=Hi%2C%20I%20want%20to%20order%20from%20Capperi%20Pizza";

const categories = [
  { id: "deals", label: "🔥 Deals" },
  { id: "pizza", label: "🍕 Pizza" },
  { id: "broast", label: "🍗 Broast" },
  { id: "burgers", label: "🍔 Burgers" },
  { id: "wings", label: "🍖 Wings" },
  { id: "pasta", label: "🍝 Pasta" },
  { id: "fries", label: "🍟 Fries" },
  { id: "rolls", label: "🌯 Rolls" },
  { id: "extras", label: "🍫 Extras" },
  { id: "drinks", label: "🥤 Drinks" },
];

/* ─── DEALS ─────────────────────────────────────────── */
type DealItem = {
  kind: "deal";
  name: string;
  includes: string[];
  price: string;
  images: string[];
};

/* ─── SIZED PIZZA ────────────────────────────────────── */
type SizedItem = {
  kind: "sized";
  name: string;
  desc?: string;
  image: string;
  sizes: { label: string; price: string }[];
};

/* ─── SIMPLE ITEM ────────────────────────────────────── */
type SimpleItem = {
  kind: "simple";
  name: string;
  desc?: string;
  price: string;
  image: string;
};

type MenuItem = DealItem | SizedItem | SimpleItem;

const PIZZA_IMG = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=350&fit=crop";
const PIZZA2_IMG = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=350&fit=crop";
const PIZZA3_IMG = "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=350&fit=crop";
const PIZZA4_IMG = "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=350&fit=crop";
const PIZZA5_IMG = "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&h=350&fit=crop";
const DRINK_IMG = "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&h=350&fit=crop";
const PASTA_IMG = "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&h=350&fit=crop";
const WINGS_IMG = "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&h=350&fit=crop";
const FRIES_IMG = "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&h=350&fit=crop";
const BROAST_IMG = "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500&h=350&fit=crop";
const BURGER_IMG = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=350&fit=crop";
const WRAP_IMG = "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&h=350&fit=crop";
const ROLL_IMG = "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&h=350&fit=crop";
const BROWNIE_IMG = "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&h=350&fit=crop";
const DESSERT_IMG = "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&h=350&fit=crop";
const CALZONE_IMG = "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500&h=350&fit=crop";
const LOADED_FRIES_IMG = "https://images.unsplash.com/photo-1576107232684-1279f58ba686?w=500&h=350&fit=crop";
const FISH_BURGER_IMG = "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=500&h=350&fit=crop";
const WATER_IMG = "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&h=350&fit=crop";
const STUFF_CRUST_IMG = "https://images.unsplash.com/photo-1589840700256-41c5d84ef86c?w=500&h=350&fit=crop";

const menuData: Record<string, { title: string; subtitle: string; items: MenuItem[] }> = {

  deals: {
    title: "🔥 Pizza Deals",
    subtitle: "Best value combos — order now!",
    items: [
      {
        kind: "deal",
        name: "Deal 01",
        includes: ["2 Small Pizzas", "1 F1 Pasta", "Drink 500ml"],
        price: "Rs. 1,540",
        images: [PIZZA2_IMG, PASTA_IMG, DRINK_IMG],
      },
      {
        kind: "deal",
        name: "Deal 02",
        includes: ["1 Medium Special Pizza", "Drink 500ml"],
        price: "Rs. 1,280",
        images: [PIZZA_IMG, DRINK_IMG],
      },
      {
        kind: "deal",
        name: "Deal 03",
        includes: ["1 Special Pizza (Large)", "Drink 500ml"],
        price: "Rs. 1,680",
        images: [PIZZA_IMG, DRINK_IMG],
      },
      {
        kind: "deal",
        name: "Square Deal",
        includes: ["1 Square Pizza (Large)", "Drink 1.5 Ltr"],
        price: "Rs. 2,240",
        images: [PIZZA4_IMG, DRINK_IMG],
      },
      {
        kind: "deal",
        name: "Chaska",
        includes: ["F1 Pasta", "6 Wings (Oven Baked)", "Drink 500ml"],
        price: "Rs. 1,050",
        images: [PASTA_IMG, WINGS_IMG, DRINK_IMG],
      },
      {
        kind: "deal",
        name: "Twins",
        includes: ["2 Special Pizzas (Large)", "Drink 1.5 Ltr"],
        price: "Rs. 3,270",
        images: [PIZZA_IMG, DRINK_IMG],
      },
      {
        kind: "deal",
        name: "Super",
        includes: ["3 Special Pizzas (Large)", "2 Drinks 1.5 Ltr"],
        price: "Rs. 4,990",
        images: [PIZZA3_IMG, DRINK_IMG],
      },
      {
        kind: "deal",
        name: "Royal",
        includes: ["2 Special Pizzas (Large)", "12 Pcs Oven Wings", "Drink 1.5 Ltr"],
        price: "Rs. 3,990",
        images: [PIZZA_IMG, WINGS_IMG, DRINK_IMG],
      },
    ],
  },

  pizza: {
    title: "🍕 Our Pizzas",
    subtitle: "Stone-baked with the finest ingredients",
    items: [
      {
        kind: "sized",
        name: "Special Pizza",
        desc: "Capperi Special / Super Supreme / Bone Fire / Peri Peri",
        image: PIZZA_IMG,
        sizes: [{ label: "Small", price: "Rs. 520" }, { label: "Medium", price: "Rs. 1,220" }, { label: "Large", price: "Rs. 1,590" }],
      },
      {
        kind: "sized",
        name: "Traditional Pizza",
        desc: "Chicken Tikka / Chicken Fajita / Hot N Spice / Cheese Lover",
        image: PIZZA2_IMG,
        sizes: [{ label: "Small", price: "Rs. 460" }, { label: "Medium", price: "Rs. 1,440" }],
      },
      {
        kind: "sized",
        name: "Stuff Crust (Round)",
        desc: "Kabab / Chicken & Cheese / Cheese Stuffer / Cheese & Sauce",
        image: STUFF_CRUST_IMG,
        sizes: [{ label: "Medium", price: "Rs. 1,429" }, { label: "Large", price: "Rs. 1,970" }],
      },
      {
        kind: "sized",
        name: "Stuff Crust (Square)",
        desc: "Kabab / Chicken & Cheese / Cheese Stuffer / Cheese & Sauce",
        image: PIZZA3_IMG,
        sizes: [{ label: "Medium", price: "Rs. 1,630" }, { label: "Large", price: "Rs. 2,360" }],
      },
      {
        kind: "sized",
        name: "Square Pizza",
        desc: "Classic square-cut pizza",
        image: PIZZA4_IMG,
        sizes: [{ label: "Small", price: "Rs. 640" }, { label: "Medium", price: "Rs. 1,440" }, { label: "Large", price: "Rs. 2,140" }],
      },
      {
        kind: "simple",
        name: "Crown Crust Pizza",
        desc: "Premium stuffed-edge crown crust",
        price: "Rs. 1,890",
        image: PIZZA5_IMG,
      },
      {
        kind: "sized",
        name: "Bihari Kebab & Malai Boti (Round)",
        image: PIZZA3_IMG,
        sizes: [{ label: "Medium", price: "Rs. 1,340" }, { label: "Large", price: "Rs. 1,720" }],
      },
      {
        kind: "sized",
        name: "Bihari Kebab & Malai Boti (Square)",
        image: PIZZA4_IMG,
        sizes: [{ label: "Medium", price: "Rs. 1,550" }, { label: "Large", price: "Rs. 2,260" }],
      },
      {
        kind: "simple",
        name: "Capperi Calzone",
        desc: "Signature folded pizza calzone",
        price: "Rs. 920",
        image: CALZONE_IMG,
      },
    ],
  },

  broast: {
    title: "🍗 Injected Chicken Broast",
    subtitle: "Juicy injected broast served with fries",
    items: [
      { kind: "simple", name: "Broast 2 Pcs", desc: "Served with crispy fries", price: "Rs. 750", image: BROAST_IMG },
      { kind: "simple", name: "Broast 4 Pcs", desc: "Served with crispy fries", price: "Rs. 1,400", image: BROAST_IMG },
      { kind: "simple", name: "Broast 8 Pcs", desc: "Family platter with fries", price: "Rs. 2,700", image: BROAST_IMG },
    ],
  },

  burgers: {
    title: "🍔 Burgers & Appetizers",
    subtitle: "Loaded burgers and crispy starters",
    items: [
      { kind: "simple", name: "Fish Burger", desc: "Crispy fish fillet with special sauce", price: "Rs. 470", image: FISH_BURGER_IMG },
      { kind: "simple", name: "Grill Burger", desc: "Flame-grilled chicken with toppings", price: "Rs. 630", image: BURGER_IMG },
      { kind: "simple", name: "Grill Wrap", desc: "Grilled chicken wrap with garlic sauce", price: "Rs. 900", image: WRAP_IMG },
      { kind: "simple", name: "Cheese Stick (4 Pcs)", desc: "Golden fried mozzarella sticks", price: "Rs. 480", image: LOADED_FRIES_IMG },
      { kind: "simple", name: "Kabob Stick (4 Pcs)", desc: "Spiced kabob sticks", price: "Rs. 500", image: BROAST_IMG },
    ],
  },

  wings: {
    title: "🍖 Chicken Wings",
    subtitle: "Crispy wings your way",
    items: [
      { kind: "simple", name: "Oven Baked Wings (6 Pcs)", desc: "Golden baked, juicy inside", price: "Rs. 360", image: WINGS_IMG },
      { kind: "simple", name: "Oven Baked Wings (12 Pcs)", desc: "Golden baked, juicy inside", price: "Rs. 720", image: WINGS_IMG },
      { kind: "simple", name: "Hot Wings (6 Pcs)", desc: "Fiery hot sauce tossed wings", price: "Rs. 490", image: WINGS_IMG },
      { kind: "simple", name: "Hot Wings (12 Pcs)", desc: "Fiery hot sauce tossed wings", price: "Rs. 780", image: WINGS_IMG },
    ],
  },

  pasta: {
    title: "🍝 Pasta",
    subtitle: "Creamy and spicy pasta, cooked fresh",
    items: [
      {
        kind: "sized",
        name: "Zinger Crunchy Pasta",
        image: PASTA_IMG,
        sizes: [{ label: "Half", price: "Rs. 500" }, { label: "Full", price: "Rs. 920" }],
      },
      {
        kind: "sized",
        name: "Crunchy Pasta",
        image: PASTA_IMG,
        sizes: [{ label: "Half", price: "Rs. 500" }, { label: "Full", price: "Rs. 750" }],
      },
      {
        kind: "sized",
        name: "Capperi Special Pasta",
        image: PASTA_IMG,
        sizes: [{ label: "Half", price: "Rs. 500" }, { label: "Full", price: "Rs. 750" }],
      },
      {
        kind: "sized",
        name: "Flaming Pasta",
        image: PASTA_IMG,
        sizes: [{ label: "Half", price: "Rs. 500" }, { label: "Full", price: "Rs. 700" }],
      },
    ],
  },

  fries: {
    title: "🍟 Fries",
    subtitle: "Crispy fries with exciting toppings",
    items: [
      { kind: "simple", name: "Loaded Fries", desc: "Cheese, jalapeños & special sauce", price: "Rs. 660", image: LOADED_FRIES_IMG },
      { kind: "simple", name: "Mayo Fries", desc: "Crispy fries with creamy mayo", price: "Rs. 440", image: FRIES_IMG },
      { kind: "simple", name: "Plat Fries", desc: "Classic salted fries", price: "Rs. 300", image: FRIES_IMG },
      { kind: "simple", name: "Pizza Fries", desc: "Fries loaded with pizza toppings", price: "Rs. 370", image: LOADED_FRIES_IMG },
    ],
  },

  rolls: {
    title: "🌯 Spin Rolls & Sandwiches",
    subtitle: "Stuffed rolls and crispy sandwiches",
    items: [
      { kind: "simple", name: "Chicken Roll", desc: "Crispy chicken in soft roll", price: "Rs. 580", image: ROLL_IMG },
      { kind: "simple", name: "Hot Peri Roll", desc: "Spicy peri peri chicken roll", price: "Rs. 580", image: ROLL_IMG },
      { kind: "simple", name: "Malai Boti Roll", desc: "Tender malai boti in roll", price: "Rs. 830", image: ROLL_IMG },
      { kind: "simple", name: "Capperi Sandwich", desc: "Signature loaded chicken sandwich", price: "Rs. 780", image: WRAP_IMG },
      { kind: "simple", name: "Crispy Sandwich", desc: "Golden crispy chicken sandwich", price: "Rs. 530", image: WRAP_IMG },
    ],
  },

  extras: {
    title: "🍫 Desserts & Extras",
    subtitle: "Sweet endings to your meal",
    items: [
      { kind: "simple", name: "Brownie", desc: "Warm rich chocolate brownie", price: "Rs. 330", image: BROWNIE_IMG },
      { kind: "simple", name: "Night Dream", desc: "Capperi's signature dessert", price: "Rs. 600", image: DESSERT_IMG },
      { kind: "simple", name: "Dip Sauce", desc: "Extra dipping sauce", price: "Rs. 105", image: FRIES_IMG },
    ],
  },

  drinks: {
    title: "🥤 Drinks",
    subtitle: "Ice-cold beverages to complete your meal",
    items: [
      { kind: "simple", name: "Regular Cold Drink", price: "Rs. 100", image: DRINK_IMG },
      { kind: "simple", name: "Cold Drink 500ml", price: "Rs. 130", image: DRINK_IMG },
      { kind: "simple", name: "Cold Drink 1 Ltr", price: "Rs. 170", image: DRINK_IMG },
      { kind: "simple", name: "Cold Drink 1.5 Ltr", price: "Rs. 230", image: DRINK_IMG },
      { kind: "simple", name: "Mineral Water (Small)", price: "Rs. 80", image: WATER_IMG },
      { kind: "simple", name: "Mineral Water (Large)", price: "Rs. 120", image: WATER_IMG },
    ],
  },
};

/* ─── DEAL CARD ────────────────────────────────────────── */
function DealCard({ item, index }: { item: DealItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      {/* Images strip */}
      <div className="flex h-36 sm:h-44">
        {item.images.map((src, i) => (
          <div
            key={i}
            className="flex-1 overflow-hidden"
            style={{ borderRight: i < item.images.length - 1 ? "2px solid white" : "none" }}
          >
            <img src={src} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif font-bold text-xl text-foreground">{item.name}</h3>
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
            DEAL
          </span>
        </div>

        {/* Includes */}
        <ul className="space-y-1">
          {item.includes.map((inc, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
              {inc}
            </li>
          ))}
        </ul>

        {/* Price */}
        <div className="mt-auto pt-3 border-t border-border flex items-center justify-between">
          <span className="text-muted-foreground text-xs uppercase tracking-wide">Total Price</span>
          <span className="text-2xl font-extrabold text-primary">{item.price}</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── SIZED ITEM CARD ─────────────────────────────────── */
function SizedCard({ item, index }: { item: SizedItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="h-36 sm:h-44 overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4 flex flex-col gap-3 flex-1">
        <h3 className="font-serif font-bold text-lg text-foreground">{item.name}</h3>
        {item.desc && <p className="text-muted-foreground text-sm">{item.desc}</p>}

        {/* Size → Price table */}
        <div className="mt-auto pt-3 border-t border-border grid gap-2">
          {item.sizes.map((s, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">{s.label}</span>
              <span className="text-lg font-extrabold text-primary">{s.price}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── SIMPLE ITEM CARD ────────────────────────────────── */
function SimpleCard({ item, index }: { item: SimpleItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="h-36 sm:h-44 overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-serif font-bold text-lg text-foreground">{item.name}</h3>
        {item.desc && <p className="text-muted-foreground text-sm">{item.desc}</p>}
        <div className="mt-auto pt-3 border-t border-border flex items-center justify-between">
          <span className="text-muted-foreground text-xs uppercase tracking-wide">Price</span>
          <span className="text-2xl font-extrabold text-primary">{item.price}</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── MAIN MENU ───────────────────────────────────────── */
export function Menu() {
  const [active, setActive] = useState("deals");
  const current = menuData[active];

  return (
    <section id="menu" className="py-20 bg-[#FBF7F2] border-t-4 border-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest mb-4">
            Full Menu
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-3">
            {current.title}
          </h2>
          <p className="text-muted-foreground text-lg">{current.subtitle}</p>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-10 md:flex-wrap md:justify-center">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 border ${
                active === cat.id
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/25 scale-105"
                  : "bg-white text-foreground border-border hover:border-primary/40 hover:text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {current.items.map((item, i) => {
              if (item.kind === "deal") return <DealCard key={i} item={item} index={i} />;
              if (item.kind === "sized") return <SizedCard key={i} item={item} index={i} />;
              return <SimpleCard key={i} item={item} index={i} />;
            })}
          </motion.div>
        </AnimatePresence>

        {/* Order CTA */}
        <div className="mt-14 text-center">
          <p className="text-muted-foreground mb-4 text-base">Seen something you like? Order directly on WhatsApp!</p>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-xl bg-[#25D366] text-white font-bold text-lg shadow-lg shadow-[#25D366]/25 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
          >
            <MessageCircle className="w-6 h-6" />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
