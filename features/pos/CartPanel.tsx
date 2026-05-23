"use client";

import { AnimatePresence } from "framer-motion";
import { ShoppingCart, Trash2, Edit2, ChevronDown, Printer, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CartItemRow } from "./CartItemRow";
import { useCartStore, useCartItems, useCartTotals } from "@/store/cart.store";
import { useUIStore } from "@/store/ui.store";
import { formatCurrency } from "@/lib/utils";
import { ORDER_TYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function CartPanel() {
  const items = useCartItems();
  const totals = useCartTotals();
  const { orderType, setOrderType, clearCart, orderNumber, discount, setDiscount } = useCartStore();
  const { openModal } = useUIStore();

  return (
    <div className="h-full flex flex-col bg-white dark:bg-surface-dark border-l border-border-light dark:border-border-dark">
      {/* Header */}
      <div className="p-4 border-b border-border-light dark:border-border-dark space-y-3 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-brand-orange" />
            <h2 className="font-semibold font-heading text-text-primary dark:text-white">
              Order #{orderNumber}
            </h2>
            {items.length > 0 && (
              <Badge variant="default" className="text-xs">{items.length}</Badge>
            )}
          </div>
          {items.length > 0 && (
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={clearCart}
              className="text-danger hover:text-danger hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Order type tabs */}
        <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
          {ORDER_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setOrderType(type)}
              className={cn(
                "flex-1 py-1.5 rounded-lg text-xs font-medium transition-all",
                orderType === type
                  ? "bg-white dark:bg-surface-dark shadow-card text-text-primary dark:text-white"
                  : "text-text-secondary"
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Cart items */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-2">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="h-16 w-16 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-3">
              <ShoppingCart className="h-8 w-8 text-gray-300 dark:text-gray-600" />
            </div>
            <p className="text-sm font-medium text-text-secondary">Cart is empty</p>
            <p className="text-xs text-text-secondary mt-1">Add items from the product grid</p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <CartItemRow key={item.product.id} item={item} />
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Totals & actions */}
      {items.length > 0 && (
        <div className="shrink-0 border-t border-border-light dark:border-border-dark p-4 space-y-3">
          {/* Totals breakdown */}
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-text-secondary">
              <span>Sub total</span>
              <span>{formatCurrency(totals.subtotal)}</span>
            </div>
            {totals.productDiscount > 0 && (
              <div className="flex justify-between text-success">
                <span>Product Discount</span>
                <span>-{formatCurrency(totals.productDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-text-secondary">
              <span className="flex items-center gap-1">
                Extra Discount
                <button
                  onClick={() => {
                    const val = prompt("Enter discount amount:");
                    if (val) setDiscount(parseFloat(val) || 0);
                  }}
                  className="text-brand-orange"
                >
                  <Edit2 className="h-3 w-3" />
                </button>
              </span>
              <span className={discount > 0 ? "text-success" : ""}>{discount > 0 ? `-${formatCurrency(discount)}` : formatCurrency(0)}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>Tax (7.5%)</span>
              <span>{formatCurrency(totals.tax)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-base text-text-primary dark:text-white">
              <span>Total</span>
              <span className="text-brand-orange">{formatCurrency(totals.total)}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <Button variant="navy" size="sm" className="text-xs">
                <Printer className="h-3.5 w-3.5" />
                KOT & Print
              </Button>
              <Button variant="secondary" size="sm" className="text-xs">
                Draft
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={() => openModal("payment")}
                className="bg-brand-orange hover:bg-brand-orange/90 text-white text-xs"
                size="sm"
              >
                <Receipt className="h-3.5 w-3.5" />
                Bill & Pay
              </Button>
              <Button variant="success" size="sm" className="text-xs bg-success hover:bg-success/90 text-white">
                <Printer className="h-3.5 w-3.5" />
                Bill & Print
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
