"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, Banknote, QrCode, Clock, CheckCircle2, SplitSquareHorizontal } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { NumberKeypad } from "./NumberKeypad";
import { useCartStore, useCartTotals, useCartItems } from "@/store/cart.store";
import { useUIStore } from "@/store/ui.store";
import { formatCurrency } from "@/lib/utils";
import type { PaymentMethod } from "@/types";
import { cn } from "@/lib/utils";

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "Cash", label: "Cash", icon: Banknote },
  { id: "Card", label: "Card", icon: CreditCard },
  { id: "UPI", label: "UPI", icon: QrCode },
  { id: "Due", label: "DUE", icon: Clock },
];

export function PaymentModal() {
  const { activeModal, closeModal } = useUIStore();
  const { clearCart, orderNumber } = useCartStore();
  const totals = useCartTotals();
  const items = useCartItems();
  const isOpen = activeModal === "payment";

  const [paymentMode, setPaymentMode] = useState<"full" | "split">("full");
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("Cash");
  const [keypadValue, setKeypadValue] = useState(String(Math.round(totals.total)));
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const enteredAmount = parseFloat(keypadValue) || 0;
  const change = enteredAmount - totals.total;
  const isDue = selectedMethod === "Due";

  const handleComplete = () => {
    setPaymentSuccess(true);
    setTimeout(() => {
      clearCart();
      closeModal();
      setPaymentSuccess(false);
      setKeypadValue("0");
    }, 1800);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      closeModal();
      setPaymentSuccess(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto scrollbar-thin p-0">
        <AnimatePresence mode="wait">
          {paymentSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-16 px-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
                className="h-20 w-20 bg-success/10 rounded-full flex items-center justify-center mb-4"
              >
                <CheckCircle2 className="h-10 w-10 text-success" />
              </motion.div>
              <h3 className="text-xl font-bold font-heading text-text-primary dark:text-white">Payment Successful!</h3>
              <p className="text-text-secondary mt-2">Order #{orderNumber} has been completed.</p>
              <p className="text-2xl font-bold text-success mt-3">{formatCurrency(totals.total)}</p>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <DialogHeader className="p-6 pb-0">
                <div className="flex items-center justify-between">
                  <DialogTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-brand-orange" />
                    Collect Payment
                  </DialogTitle>
                  <div className="text-right">
                    <p className="text-xs text-text-secondary">Order #{orderNumber}</p>
                    <p className="text-lg font-bold text-brand-orange">{formatCurrency(totals.total)}</p>
                  </div>
                </div>
              </DialogHeader>

              <div className="p-6 space-y-5">
                {/* Mode tabs */}
                <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
                  {[
                    { id: "full", label: "Full Payment" },
                    { id: "split", label: "Split Bill" },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setPaymentMode(mode.id as "full" | "split")}
                      className={cn(
                        "flex-1 py-2 rounded-lg text-sm font-medium transition-all",
                        paymentMode === mode.id
                          ? "bg-white dark:bg-surface-dark shadow-card text-text-primary dark:text-white"
                          : "text-text-secondary"
                      )}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>

                {/* Payment methods */}
                <div className="grid grid-cols-4 gap-2">
                  {PAYMENT_METHODS.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={cn(
                        "flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all",
                        selectedMethod === method.id
                          ? "border-brand-orange bg-brand-orange/10 text-brand-orange"
                          : "border-border-light dark:border-border-dark text-text-secondary hover:border-brand-orange/50 hover:text-brand-orange"
                      )}
                    >
                      <method.icon className="h-5 w-5" />
                      <span className="text-xs font-medium">{method.label}</span>
                    </button>
                  ))}
                </div>

                {/* Amount display */}
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl text-center">
                  <p className="text-3xl font-bold font-heading text-text-primary dark:text-white">
                    {formatCurrency(enteredAmount)}
                  </p>
                </div>

                {/* Keypad */}
                <NumberKeypad
                  value={keypadValue}
                  onChange={setKeypadValue}
                  quickAmounts={[500, 1000, 2000, 5000]}
                />

                <Separator />

                {/* Summary */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-text-secondary">
                    <span>Total Bill</span>
                    <span className="font-medium text-text-primary dark:text-white">{formatCurrency(totals.total)}</span>
                  </div>
                  <div className="flex justify-between text-text-secondary">
                    <span>Amount Entered</span>
                    <span className="font-medium text-text-primary dark:text-white">{formatCurrency(enteredAmount)}</span>
                  </div>
                  {!isDue && change !== 0 && (
                    <div className={cn("flex justify-between font-semibold", change >= 0 ? "text-success" : "text-danger")}>
                      <span>{change >= 0 ? "Change" : "Due Amount"}</span>
                      <span>{formatCurrency(Math.abs(change))}</span>
                    </div>
                  )}
                  {isDue && (
                    <div className="flex justify-between font-semibold text-danger">
                      <span>Due Amount</span>
                      <span>{formatCurrency(totals.total)}</span>
                    </div>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => closeModal()}>
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 bg-brand-orange hover:bg-brand-orange/90 text-white"
                    onClick={handleComplete}
                    disabled={!isDue && enteredAmount < totals.total}
                  >
                    Complete Payment
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
