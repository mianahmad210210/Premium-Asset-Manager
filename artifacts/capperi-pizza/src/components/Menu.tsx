import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";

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

type DealItem = {
  kind: "deal";
  name: string;
  includes: string[];
  price: string;
  priceNum: number;
  images: string[];
};
type SizedItem = {
  kind: "sized";
  name: string;
  desc?: string;
  image: string;
  sizes: { label: string; price: string; priceNum: number }[];
};
type SimpleItem = {
  kind: "simple";
  name: string;
  desc?: string;
  price: string;
  priceNum: number;
  image: string;
};
type MenuItem = DealItem | SizedItem | SimpleItem;

const P = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=350&fit=crop";
const P2 = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=350&fit=crop";
const P3 = "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&h=350&fit=crop";
const P4 = "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=350&fit=crop";
const P5 = "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&h=350&fit=crop";
const DRINK = "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&h=350&fit=crop";
const PASTA = "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&h=350&fit=crop";
const WINGS = "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&h=350&fit=crop";
const FRIES = "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&h=350&fit=crop";
const BROAST = "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500&h=350&fit=crop";
const BURGER = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=350&fit=crop";
const WRAP = "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&h=350&fit=crop";
const ROLL = "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&h=350&fit=crop";
const BROWNIE = "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&h=350&fit=crop";
const DESSERT = "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&h=350&fit=crop";
const CALZONE = "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500&h=350&fit=crop";
const LOADED = "https://images.unsplash.com/photo-1576107232684-1279f58ba686?w=500&h=350&fit=crop";
const FISH = "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=500&h=350&fit=crop";
const WATER = "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&h=350&fit=crop";
const CRUST = "https://images.unsplash.com/photo-1589840700256-41c5d84ef86c?w=500&h=350&fit=crop";

const menuData: Record<string, { title: string; subtitle: string; items: MenuItem[] }> = {
  deals: {
    title: "🔥 Pizza Deals",
    subtitle: "Best value combos — order now!",
    items: [
      { kind: "deal", name: "Deal 01", includes: ["2 Small Pizzas", "1 F1 Pasta", "Drink 500ml"], price: "Rs. 1,540", priceNum: 1540, images: [P2, PASTA, DRINK] },
      { kind: "deal", name: "Deal 02", includes: ["1 Medium Special Pizza", "Drink 500ml"], price: "Rs. 1,280", priceNum: 1280, images: [P, DRINK] },
      { kind: "deal", name: "Deal 03", includes: ["1 Special Pizza (Large)", "Drink 500ml"], price: "Rs. 1,680", priceNum: 1680, images: [P, DRINK] },
      { kind: "deal", name: "Square Deal", includes: ["1 Square Pizza (Large)", "Drink 1.5 Ltr"], price: "Rs. 2,240", priceNum: 2240, images: [P4, DRINK] },
      { kind: "deal", name: "Chaska", includes: ["F1 Pasta", "6 Wings (Oven Baked)", "Drink 500ml"], price: "Rs. 1,050", priceNum: 1050, images: [PASTA, WINGS, DRINK] },
      { kind: "deal", name: "Twins", includes: ["2 Special Pizzas (Large)", "Drink 1.5 Ltr"], price: "Rs. 3,270", priceNum: 3270, images: [P, DRINK] },
      { kind: "deal", name: "Super", includes: ["3 Special Pizzas (Large)", "2 Drinks 1.5 Ltr"], price: "Rs. 4,990", priceNum: 4990, images: [P3, DRINK] },
      { kind: "deal", name: "Royal", includes: ["2 Special Pizzas (Large)", "12 Pcs Oven Wings", "Drink 1.5 Ltr"], price: "Rs. 3,990", priceNum: 3990, images: [P, WINGS, DRINK] },
    ],
  },
  pizza: {
    title: "🍕 Our Pizzas",
    subtitle: "Stone-baked to perfection",
    items: [
      { kind: "sized", name: "Special Pizza", desc: "Capperi Special / Super Supreme / Bone Fire / Peri Peri", image: P, sizes: [{ label: "Small", price: "Rs. 520", priceNum: 520 }, { label: "Medium", price: "Rs. 1,220", priceNum: 1220 }, { label: "Large", price: "Rs. 1,590", priceNum: 1590 }] },
      { kind: "sized", name: "Traditional Pizza", desc: "Chicken Tikka / Fajita / Hot N Spice / Cheese Lover", image: P2, sizes: [{ label: "Small", price: "Rs. 460", priceNum: 460 }, { label: "Medium", price: "Rs. 1,440", priceNum: 1440 }] },
      { kind: "sized", name: "Stuff Crust (Round)", desc: "Kabab / Chicken & Cheese / Cheese & Sauce Stuffer", image: CRUST, sizes: [{ label: "Medium", price: "Rs. 1,429", priceNum: 1429 }, { label: "Large", price: "Rs. 1,970", priceNum: 1970 }] },
      { kind: "sized", name: "Stuff Crust (Square)", desc: "Kabab / Chicken & Cheese / Cheese & Sauce Stuffer", image: P3, sizes: [{ label: "Medium", price: "Rs. 1,630", priceNum: 1630 }, { label: "Large", price: "Rs. 2,360", priceNum: 2360 }] },
      { kind: "sized", name: "Square Pizza", desc: "Classic square-cut pizza", image: P4, sizes: [{ label: "Small", price: "Rs. 640", priceNum: 640 }, { label: "Medium", price: "Rs. 1,440", priceNum: 1440 }, { label: "Large", price: "Rs. 2,140", priceNum: 2140 }] },
      { kind: "simple", name: "Crown Crust", desc: "Premium stuffed-edge crown crust pizza", price: "Rs. 1,890", priceNum: 1890, image: P5 },
      { kind: "sized", name: "Bihari Kebab & Malai Boti (Round)", image: P3, sizes: [{ label: "Medium", price: "Rs. 1,340", priceNum: 1340 }, { label: "Large", price: "Rs. 1,720", priceNum: 1720 }] },
      { kind: "sized", name: "Bihari Kebab & Malai Boti (Square)", image: P4, sizes: [{ label: "Medium", price: "Rs. 1,550", priceNum: 1550 }, { label: "Large", price: "Rs. 2,260", priceNum: 2260 }] },
      { kind: "simple", name: "Capperi Calzone", desc: "Signature folded pizza calzone", price: "Rs. 920", priceNum: 920, image: CALZONE },
    ],
  },
  broast: {
    title: "🍗 Injected Chicken Broast",
    subtitle: "Juicy injected broast with fries",
    items: [
      { kind: "simple", name: "Broast 2 Pcs", desc: "Served with crispy fries", price: "Rs. 750", priceNum: 750, image: BROAST },
      { kind: "simple", name: "Broast 4 Pcs", desc: "Served with crispy fries", price: "Rs. 1,400", priceNum: 1400, image: BROAST },
      { kind: "simple", name: "Broast 8 Pcs", desc: "Family platter with fries", price: "Rs. 2,700", priceNum: 2700, image: BROAST },
    ],
  },
  burgers: {
    title: "🍔 Burgers & Appetizers",
    subtitle: "Loaded burgers and crispy starters",
    items: [
      { kind: "simple", name: "Fish Burger", desc: "Crispy fish fillet with special sauce", price: "Rs. 470", priceNum: 470, image: FISH },
      { kind: "simple", name: "Grill Burger", desc: "Flame-grilled chicken with toppings", price: "Rs. 630", priceNum: 630, image: BURGER },
      { kind: "simple", name: "Grill Wrap", desc: "Grilled chicken wrap with garlic sauce", price: "Rs. 900", priceNum: 900, image: WRAP },
      { kind: "simple", name: "Cheese Stick (4 Pcs)", desc: "Golden fried mozzarella sticks", price: "Rs. 480", priceNum: 480, image: LOADED },
      { kind: "simple", name: "Kabob Stick (4 Pcs)", desc: "Spiced kabob sticks", price: "Rs. 500", priceNum: 500, image: BROAST },
    ],
  },
  wings: {
    title: "🍖 Chicken Wings",
    subtitle: "Crispy wings your way",
    items: [
      { kind: "simple", name: "Oven Baked Wings (6 Pcs)", desc: "Golden baked, juicy inside", price: "Rs. 360", priceNum: 360, image: WINGS },
      { kind: "simple", name: "Oven Baked Wings (12 Pcs)", desc: "Golden baked, juicy inside", price: "Rs. 720", priceNum: 720, image: WINGS },
      { kind: "simple", name: "Hot Wings (6 Pcs)", desc: "Fiery hot sauce tossed wings", price: "Rs. 490", priceNum: 490, image: WINGS },
      { kind: "simple", name: "Hot Wings (12 Pcs)", desc: "Fiery hot sauce tossed wings", price: "Rs. 780", priceNum: 780, image: WINGS },
    ],
  },
  pasta: {
    title: "🍝 Pasta",
    subtitle: "Creamy and spicy, cooked fresh",
    items: [
      { kind: "sized", name: "Zinger Crunchy Pasta", image: PASTA, sizes: [{ label: "Half", price: "Rs. 500", priceNum: 500 }, { label: "Full", price: "Rs. 920", priceNum: 920 }] },
      { kind: "sized", name: "Crunchy Pasta", image: PASTA, sizes: [{ label: "Half", price: "Rs. 500", priceNum: 500 }, { label: "Full", price: "Rs. 750", priceNum: 750 }] },
      { kind: "sized", name: "Capperi Special Pasta", image: PASTA, sizes: [{ label: "Half", price: "Rs. 500", priceNum: 500 }, { label: "Full", price: "Rs. 750", priceNum: 750 }] },
      { kind: "sized", name: "Flaming Pasta", image: PASTA, sizes: [{ label: "Half", price: "Rs. 500", priceNum: 500 }, { label: "Full", price: "Rs. 700", priceNum: 700 }] },
    ],
  },
  fries: {
    title: "🍟 Fries",
    subtitle: "Crispy fries with exciting toppings",
    items: [
      { kind: "simple", name: "Loaded Fries", desc: "Cheese, jalapeños & special sauce", price: "Rs. 660", priceNum: 660, image: LOADED },
      { kind: "simple", name: "Mayo Fries", desc: "Crispy fries with creamy mayo", price: "Rs. 440", priceNum: 440, image: FRIES },
      { kind: "simple", name: "Plat Fries", desc: "Classic salted fries", price: "Rs. 300", priceNum: 300, image: FRIES },
      { kind: "simple", name: "Pizza Fries", desc: "Fries loaded with pizza toppings", price: "Rs. 370", priceNum: 370, image: LOADED },
    ],
  },
  rolls: {
    title: "🌯 Spin Rolls & Sandwiches",
    subtitle: "Stuffed rolls and crispy sandwiches",
    items: [
      { kind: "simple", name: "Chicken Roll", desc: "Crispy chicken in soft roll", price: "Rs. 580", priceNum: 580, image: ROLL },
      { kind: "simple", name: "Hot Peri Roll", desc: "Spicy peri peri chicken roll", price: "Rs. 580", priceNum: 580, image: ROLL },
      { kind: "simple", name: "Malai Boti Roll", desc: "Tender malai boti in roll", price: "Rs. 830", priceNum: 830, image: ROLL },
      { kind: "simple", name: "Capperi Sandwich", desc: "Signature loaded chicken sandwich", price: "Rs. 780", priceNum: 780, image: WRAP },
      { kind: "simple", name: "Crispy Sandwich", desc: "Golden crispy chicken sandwich", price: "Rs. 530", priceNum: 530, image: WRAP },
    ],
  },
  extras: {
    title: "🍫 Desserts & Extras",
    subtitle: "Sweet endings to your meal",
    items: [
      { kind: "simple", name: "Brownie", desc: "Warm rich chocolate brownie", price: "Rs. 330", priceNum: 330, image: BROWNIE },
      { kind: "simple", name: "Night Dream", desc: "Capperi's signature dessert", price: "Rs. 600", priceNum: 600, image: DESSERT },
      { kind: "simple", name: "Dip Sauce", desc: "Extra dipping sauce", price: "Rs. 105", priceNum: 105, image: FRIES },
    ],
  },
  drinks: {
    title: "🥤 Drinks",
    subtitle: "Ice-cold beverages to complete your meal",
    items: [
      { kind: "simple", name: "Regular Cold Drink", price: "Rs. 100", priceNum: 100, image: DRINK },
      { kind: "simple", name: "Cold Drink 500ml", price: "Rs. 130", priceNum: 130, image: DRINK },
      { kind: "simple", name: "Cold Drink 1 Ltr", price: "Rs. 170", priceNum: 170, image: DRINK },
      { kind: "simple", name: "Cold Drink 1.5 Ltr", price: "Rs. 230", priceNum: 230, image: DRINK },
      { kind: "simple", name: "Mineral Water (Small)", price: "Rs. 80", priceNum: 80, image: WATER },
      { kind: "simple", name: "Mineral Water (Large)", price: "Rs. 120", priceNum: 120, image: WATER },
    ],
  },
};

/* ── ADD BUTTON ─────────────────────────────── */
function AddButton({ onAdd }: { onAdd: () => void }) {
  const [added, setAdded] = useState(false);
  const handle = () => {
    onAdd();
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };
  return (
    <button
      onClick={handle}
      className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 active:scale-95 ${
        added
          ? "bg-green-500 text-white"
          : "bg-primary text-white hover:bg-primary/90 shadow-md shadow-primary/20"
      }`}
    >
      {added ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
      {added ? "Added!" : "Add"}
    </button>
  );
}

/* ── DEAL CARD ──────────────────────────────── */
function DealCard({ item, catId, idx }: { item: DealItem; catId: string; idx: number }) {
  const { addItem } = useCart();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05, duration: 0.3 }}
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      {/* Combo images */}
      <div className="flex h-36 sm:h-44">
        {item.images.map((src, i) => (
          <div key={i} className="flex-1 overflow-hidden" style={{ borderRight: i < item.images.length - 1 ? "2px solid white" : "none" }}>
            <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
          </div>
        ))}
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="font-serif font-bold text-lg text-foreground flex-1">{item.name}</h3>
          <span className="text-[10px] font-black bg-primary/10 text-primary px-2 py-0.5 rounded-full uppercase tracking-wider">Deal</span>
        </div>
        <ul className="space-y-1">
          {item.includes.map((inc, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
              {inc}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-3 border-t border-border flex items-center justify-between gap-2">
          <span className="text-2xl font-black text-primary">{item.price}</span>
          <AddButton onAdd={() => addItem({ key: `${catId}-${item.name}`, name: item.name, priceNum: item.priceNum })} />
        </div>
      </div>
    </motion.div>
  );
}

/* ── SIZED CARD ──────────────────────────────── */
function SizedCard({ item, catId, idx }: { item: SizedItem; catId: string; idx: number }) {
  const { addItem } = useCart();
  const [sel, setSel] = useState(0);
  const chosen = item.sizes[sel];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05, duration: 0.3 }}
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="h-36 sm:h-44 overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="p-4 flex flex-col gap-3 flex-1">
        <h3 className="font-serif font-bold text-base text-foreground">{item.name}</h3>
        {item.desc && <p className="text-muted-foreground text-xs">{item.desc}</p>}

        {/* Size selector */}
        <div className="flex gap-1.5 flex-wrap">
          {item.sizes.map((s, i) => (
            <button
              key={i}
              onClick={() => setSel(i)}
              className={`flex-1 min-w-0 py-1.5 rounded-lg text-xs font-bold border transition-all duration-150 ${
                sel === i ? "bg-primary text-white border-primary" : "bg-muted text-foreground border-border hover:border-primary/40"
              }`}
            >
              <div>{s.label}</div>
              <div className={`font-black text-sm mt-0.5 ${sel === i ? "text-white" : "text-primary"}`}>{s.price}</div>
            </button>
          ))}
        </div>

        <div className="mt-auto pt-3 border-t border-border flex items-center justify-between gap-2">
          <div>
            <p className="text-xs text-muted-foreground">{chosen.label}</p>
            <p className="text-2xl font-black text-primary">{chosen.price}</p>
          </div>
          <AddButton onAdd={() => addItem({ key: `${catId}-${item.name}-${chosen.label}`, name: item.name, size: chosen.label, priceNum: chosen.priceNum })} />
        </div>
      </div>
    </motion.div>
  );
}

/* ── SIMPLE CARD ────────────────────────────── */
function SimpleCard({ item, catId, idx }: { item: SimpleItem; catId: string; idx: number }) {
  const { addItem } = useCart();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05, duration: 0.3 }}
      className="bg-card border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="h-36 sm:h-44 overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-serif font-bold text-base text-foreground">{item.name}</h3>
        {item.desc && <p className="text-muted-foreground text-xs">{item.desc}</p>}
        <div className="mt-auto pt-3 border-t border-border flex items-center justify-between gap-2">
          <span className="text-2xl font-black text-primary">{item.price}</span>
          <AddButton onAdd={() => addItem({ key: `${catId}-${item.name}`, name: item.name, priceNum: item.priceNum })} />
        </div>
      </div>
    </motion.div>
  );
}

/* ── MAIN MENU ──────────────────────────────── */
export function Menu() {
  const [active, setActive] = useState("deals");
  const current = menuData[active];

  return (
    <section id="menu" className="py-16 bg-[#FBF7F2] border-t-4 border-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Full Menu
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-2">{current.title}</h2>
          <p className="text-muted-foreground">{current.subtitle}</p>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 md:flex-wrap md:justify-center" style={{ scrollbarWidth: "none" }}>
          {categories.map(cat => (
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

        {/* Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {current.items.map((item, i) => {
              if (item.kind === "deal") return <DealCard key={i} item={item} catId={active} idx={i} />;
              if (item.kind === "sized") return <SizedCard key={i} item={item} catId={active} idx={i} />;
              return <SimpleCard key={i} item={item} catId={active} idx={i} />;
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
