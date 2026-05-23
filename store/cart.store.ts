import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
import { useShallow } from "zustand/react/shallow";
import type { CartItem, Product, OrderType } from "@/types";
import { TAX_RATE } from "@/lib/constants";

interface CartState {
  items: CartItem[];
  orderType: OrderType;
  tableNumber: string | null;
  customerId: string | null;
  customerName: string | null;
  discount: number;
  couponDiscount: number;
  note: string;
  orderNumber: number;
}

interface CartActions {
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  updateNotes: (productId: string, notes: string) => void;
  clearCart: () => void;
  setDiscount: (amount: number) => void;
  setCouponDiscount: (amount: number) => void;
  setOrderType: (type: OrderType) => void;
  setCustomer: (id: string | null, name?: string) => void;
  setTableNumber: (table: string | null) => void;
  setNote: (note: string) => void;
}

type CartStore = CartState & CartActions;

export const useCartStore = create<CartStore>()(
  persist(
    immer((set) => ({
      items: [],
      orderType: "Dine In",
      tableNumber: null,
      customerId: null,
      customerName: null,
      discount: 0,
      couponDiscount: 0,
      note: "",
      orderNumber: 10244,

      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id);
          if (existing) {
            existing.quantity += 1;
          } else {
            state.items.push({ product, quantity: 1 });
          }
        }),

      removeItem: (productId) =>
        set((state) => {
          state.items = state.items.filter((i) => i.product.id !== productId);
        }),

      updateQuantity: (productId, qty) =>
        set((state) => {
          if (qty <= 0) {
            state.items = state.items.filter((i) => i.product.id !== productId);
          } else {
            const item = state.items.find((i) => i.product.id === productId);
            if (item) item.quantity = qty;
          }
        }),

      updateNotes: (productId, notes) =>
        set((state) => {
          const item = state.items.find((i) => i.product.id === productId);
          if (item) item.notes = notes;
        }),

      clearCart: () =>
        set((state) => {
          state.items = [];
          state.discount = 0;
          state.couponDiscount = 0;
          state.note = "";
          state.tableNumber = null;
          state.customerId = null;
          state.customerName = null;
          state.orderNumber += 1;
        }),

      setDiscount: (amount) =>
        set((state) => {
          state.discount = amount;
        }),

      setCouponDiscount: (amount) =>
        set((state) => {
          state.couponDiscount = amount;
        }),

      setOrderType: (type) =>
        set((state) => {
          state.orderType = type;
        }),

      setCustomer: (id, name) =>
        set((state) => {
          state.customerId = id;
          state.customerName = name ?? null;
        }),

      setTableNumber: (table) =>
        set((state) => {
          state.tableNumber = table;
        }),

      setNote: (note) =>
        set((state) => {
          state.note = note;
        }),
    })),
    {
      name: "afropos-cart",
    }
  )
);

// Selector hooks — use these, never destructure the full store
export const useCartItems = () => useCartStore((s) => s.items);
export const useCartCount = () => useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));

export const useCartTotals = () =>
  useCartStore(
    useShallow((s) => {
      const subtotal = s.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      const productDiscount = s.items.reduce(
        (sum, item) =>
          sum +
          (item.product.originalPrice
            ? (item.product.originalPrice - item.product.price) * item.quantity
            : 0),
        0
      );
      const extraDiscount = s.discount;
      const couponDiscount = s.couponDiscount;
      const discountedSubtotal = subtotal - extraDiscount - couponDiscount;
      const tax = discountedSubtotal * TAX_RATE;
      const total = discountedSubtotal + tax;
      return { subtotal, productDiscount, extraDiscount, couponDiscount, tax, total };
    })
  );
