"use client";

import Image from "next/image";
import { Plus, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils";
import { useCartStore } from "@/store/cart.store";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: "0 8px 24px rgba(0,0,0,0.10)" }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "bg-white dark:bg-surface-dark rounded-2xl border border-border-light dark:border-border-dark overflow-hidden cursor-pointer transition-shadow group",
        isOutOfStock && "opacity-60 grayscale cursor-not-allowed"
      )}
      onClick={() => !isOutOfStock && addItem(product)}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-800">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {isLowStock && (
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-warning/90 text-yellow-900 text-xs font-medium px-2 py-1 rounded-full">
            <AlertTriangle className="h-3 w-3" />
            Low stock
          </div>
        )}
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="bg-white text-text-primary text-xs font-bold px-3 py-1 rounded-full">
              Out of Stock
            </span>
          </div>
        )}
        {!isOutOfStock && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="absolute bottom-2 right-2 h-8 w-8 bg-brand-orange text-white rounded-full flex items-center justify-center shadow-orange-glow"
            onClick={(e) => {
              e.stopPropagation();
              addItem(product);
            }}
          >
            <Plus className="h-4 w-4" />
          </motion.button>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-sm font-medium text-text-primary dark:text-white truncate">{product.name}</p>
        <p className="text-sm font-bold text-brand-orange mt-0.5">
          {formatCurrency(product.price)}
        </p>
      </div>
    </motion.div>
  );
}
