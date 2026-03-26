import { useState } from "react";
import { ShoppingCart, X, Plus, Minus, MessageCircle, ChevronUp, ChevronDown, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

export function CartBar() {
  const { items, totalItems, totalPrice, setQty, removeItem, clearCart, generateWAUrl } = useCart();
  const [expanded, setExpanded] = useState(false);

  if (totalItems === 0) return null;

  const handleOrder = () => {
    window.open(generateWAUrl(), "_blank");
  };

  return (
    <div className="fixed bottom-16 left-0 right-0 z-40 px-3 pb-2">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mb-2 bg-white rounded-2xl shadow-2xl border border-border overflow-hidden max-h-64 overflow-y-auto"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-primary/5">
              <span className="font-bold text-foreground text-sm">Your Cart ({totalItems} items)</span>
              <button onClick={clearCart} className="flex items-center gap-1 text-xs text-destructive font-semibold">
                <Trash2 className="w-3 h-3" /> Clear All
              </button>
            </div>
            {items.map(item => (
              <div key={item.key} className="flex items-center gap-3 px-4 py-3 border-b border-border/50 last:border-0">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground truncate">{item.name}</p>
                  {item.size && <p className="text-xs text-muted-foreground">{item.size}</p>}
                  <p className="text-xs font-bold text-primary">Rs. {item.priceNum.toLocaleString()} each</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => setQty(item.key, item.quantity - 1)}
                    className="w-7 h-7 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-5 text-center font-bold text-sm">{item.quantity}</span>
                  <button
                    onClick={() => setQty(item.key, item.quantity + 1)}
                    className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => removeItem(item.key)}
                    className="w-7 h-7 rounded-full bg-destructive/10 text-destructive flex items-center justify-center hover:bg-destructive hover:text-white transition-colors ml-1"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Summary Bar */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-2 bg-white rounded-2xl shadow-2xl border border-border p-2"
      >
        {/* Toggle expand */}
        <button
          onClick={() => setExpanded(e => !e)}
          className="flex items-center gap-2 flex-1 min-w-0 px-2"
        >
          <div className="relative">
            <ShoppingCart className="w-5 h-5 text-primary" />
            <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-secondary text-[9px] font-black text-foreground flex items-center justify-center">
              {totalItems}
            </span>
          </div>
          <div className="text-left min-w-0">
            <p className="text-xs text-muted-foreground leading-none">{totalItems} item{totalItems > 1 ? "s" : ""}</p>
            <p className="font-extrabold text-primary text-sm leading-tight">Rs. {totalPrice.toLocaleString()}</p>
          </div>
          {expanded ? <ChevronDown className="w-4 h-4 text-muted-foreground ml-1" /> : <ChevronUp className="w-4 h-4 text-muted-foreground ml-1" />}
        </button>

        {/* Order Button */}
        <button
          onClick={handleOrder}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-white font-bold text-sm shadow-lg shadow-[#25D366]/25 hover:bg-[#1da355] active:scale-95 transition-all duration-150 flex-shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          Order on WhatsApp
        </button>
      </motion.div>
    </div>
  );
}
