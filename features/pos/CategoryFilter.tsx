"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { categories } from "@/lib/mock-data/categories";
import { usePOSStore } from "@/store/pos.store";

export function CategoryFilter() {
  const { selectedCategoryId, setCategory } = usePOSStore();

  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
      {categories.map((cat) => {
        const isActive = selectedCategoryId === cat.id || (cat.id === "all" && !selectedCategoryId);
        return (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id === "all" ? null : cat.id)}
            className={cn(
              "relative flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all shrink-0",
              isActive
                ? "text-white"
                : "text-text-secondary hover:text-text-primary dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="activeCategoryBg"
                className="absolute inset-0 bg-brand-orange rounded-xl"
                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className="relative z-10">{cat.name}</span>
            {cat.productCount !== undefined && (
              <span className={cn("relative z-10 text-xs", isActive ? "text-white/80" : "text-text-secondary")}>
                ({cat.productCount})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
