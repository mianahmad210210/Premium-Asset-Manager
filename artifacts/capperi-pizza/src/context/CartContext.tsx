import { createContext, useContext, useReducer, ReactNode } from "react";

export interface CartItem {
  key: string;
  name: string;
  size?: string;
  priceNum: number;
  quantity: number;
}

type CartAction =
  | { type: "ADD"; item: CartItem }
  | { type: "REMOVE"; key: string }
  | { type: "SET_QTY"; key: string; qty: number }
  | { type: "CLEAR" };

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "ADD": {
      const existing = state.find(i => i.key === action.item.key);
      if (existing) {
        return state.map(i => i.key === action.item.key ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...state, { ...action.item, quantity: 1 }];
    }
    case "REMOVE":
      return state.filter(i => i.key !== action.key);
    case "SET_QTY":
      if (action.qty <= 0) return state.filter(i => i.key !== action.key);
      return state.map(i => i.key === action.key ? { ...i, quantity: action.qty } : i);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  generateWAUrl: () => string;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);

  const addItem = (item: Omit<CartItem, "quantity">) =>
    dispatch({ type: "ADD", item: { ...item, quantity: 1 } });
  const removeItem = (key: string) => dispatch({ type: "REMOVE", key });
  const setQty = (key: string, qty: number) => dispatch({ type: "SET_QTY", key, qty });
  const clearCart = () => dispatch({ type: "CLEAR" });

  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = items.reduce((s, i) => s + i.priceNum * i.quantity, 0);

  const generateWAUrl = () => {
    const lines = items.map(i => {
      const size = i.size ? ` (${i.size})` : "";
      return `• ${i.name}${size} x${i.quantity} — Rs. ${(i.priceNum * i.quantity).toLocaleString()}`;
    });
    const msg = [
      "Hi! I want to order from Capperi Pizza 🍕",
      "",
      "*My Order:*",
      ...lines,
      "",
      `*Total: Rs. ${totalPrice.toLocaleString()}*`,
      "",
      "Please confirm my order! 🙏",
    ].join("\n");
    return `https://wa.me/923066785555?text=${encodeURIComponent(msg)}`;
  };

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, setQty, clearCart, totalItems, totalPrice, generateWAUrl }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
