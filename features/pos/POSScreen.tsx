"use client";

import { useState } from "react";
import { Search, Grid, List, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CategoryFilter } from "./CategoryFilter";
import { ProductGrid } from "./ProductGrid";
import { CartPanel } from "./CartPanel";
import { PaymentModal } from "./PaymentModal";
import { usePOSStore } from "@/store/pos.store";
import { useCartCount } from "@/store/cart.store";
import { cn } from "@/lib/utils";

export function POSScreen() {
  const { searchQuery, setSearchQuery, viewMode, setViewMode } = usePOSStore();
  const cartCount = useCartCount();
  const [mobileView, setMobileView] = useState<"products" | "cart">("products");

  return (
    <div className="h-full flex flex-col">
      {/* Mobile tab switcher */}
      <div className="md:hidden flex border-b border-border-light dark:border-border-dark">
        <button
          onClick={() => setMobileView("products")}
          className={cn(
            "flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors",
            mobileView === "products"
              ? "border-brand-orange text-brand-orange"
              : "border-transparent text-text-secondary"
          )}
        >
          <Grid className="h-4 w-4" />
          Products
        </button>
        <button
          onClick={() => setMobileView("cart")}
          className={cn(
            "flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors relative",
            mobileView === "cart"
              ? "border-brand-orange text-brand-orange"
              : "border-transparent text-text-secondary"
          )}
        >
          <ShoppingCart className="h-4 w-4" />
          Cart
          {cartCount > 0 && (
            <span className="absolute top-2 right-8 h-5 w-5 bg-brand-orange text-white text-xs rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Desktop: split layout | Mobile: tab content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Product area */}
        <div className={cn(
          "flex flex-col flex-1 md:flex-[3] overflow-hidden",
          mobileView === "cart" ? "hidden md:flex" : "flex"
        )}>
          {/* Search + filters bar */}
          <div className="p-4 space-y-3 border-b border-border-light dark:border-border-dark bg-white dark:bg-surface-dark shrink-0">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search in products..."
                  className="w-full h-10 pl-9 pr-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-border-light dark:border-border-dark text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/30 focus:border-brand-orange transition-all"
                />
              </div>
              <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setViewMode("grid")}
                  className={cn(viewMode === "grid" && "bg-white dark:bg-surface-dark shadow-card text-brand-orange")}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setViewMode("list")}
                  className={cn(viewMode === "list" && "bg-white dark:bg-surface-dark shadow-card text-brand-orange")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <CategoryFilter />
          </div>

          {/* Product grid */}
          <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
            <ProductGrid />
          </div>
        </div>

        {/* Cart panel */}
        <div className={cn(
          "w-full md:w-80 lg:w-96 shrink-0",
          mobileView === "products" ? "hidden md:block" : "block"
        )}>
          <CartPanel />
        </div>
      </div>

      {/* Payment modal */}
      <PaymentModal />
    </div>
  );
}
