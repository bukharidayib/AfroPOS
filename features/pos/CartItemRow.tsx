"use client";

import { Minus, Plus, Trash2, StickyNote } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/cart.store";
import type { CartItem } from "@/types";
import Image from "next/image";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { removeItem, updateQuantity } = useCartStore();
  const lineTotal = item.product.price * item.quantity;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.18 }}
      className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-border-light dark:border-border-dark"
    >
      {/* Thumbnail */}
      <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 shrink-0">
        <Image
          src={item.product.image}
          alt={item.product.name}
          fill
          className="object-cover"
          sizes="48px"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-text-primary dark:text-white truncate">{item.product.name}</p>
          <button
            onClick={() => removeItem(item.product.id)}
            className="p-1 rounded-lg text-text-secondary hover:text-danger hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors shrink-0"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="text-xs text-text-secondary mt-0.5">
          {formatCurrency(item.product.price)} × {item.quantity}
        </p>
        {item.notes && (
          <div className="flex items-center gap-1 mt-1">
            <StickyNote className="h-3 w-3 text-text-secondary" />
            <p className="text-xs text-text-secondary truncate">{item.notes}</p>
          </div>
        )}

        {/* Qty controls + line total */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1">
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              className="h-6 w-6 rounded-full border border-border-light dark:border-border-dark hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center text-text-secondary hover:text-text-primary dark:hover:text-white transition-colors"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-7 text-center text-sm font-semibold text-text-primary dark:text-white">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              className="h-6 w-6 rounded-full bg-brand-orange hover:bg-brand-orange/90 flex items-center justify-center text-white transition-colors"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
          <p className="text-sm font-bold text-brand-orange">{formatCurrency(lineTotal)}</p>
        </div>
      </div>
    </motion.div>
  );
}
