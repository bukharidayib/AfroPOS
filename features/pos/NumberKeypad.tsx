"use client";

import { Delete } from "lucide-react";
import { cn } from "@/lib/utils";

interface NumberKeypadProps {
  value: string;
  onChange: (value: string) => void;
  quickAmounts?: number[];
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"];

export function NumberKeypad({ value, onChange, quickAmounts }: NumberKeypadProps) {
  const handleKey = (key: string) => {
    if (key === "⌫") {
      onChange(value.slice(0, -1) || "0");
    } else if (key === ".") {
      if (!value.includes(".")) onChange(value + ".");
    } else {
      const newVal = value === "0" ? key : value + key;
      // Limit to reasonable number
      if (newVal.length <= 10) onChange(newVal);
    }
  };

  return (
    <div className="space-y-2">
      {/* Quick amount chips */}
      {quickAmounts && quickAmounts.length > 0 && (
        <div className="grid grid-cols-4 gap-2">
          {quickAmounts.map((amt) => (
            <button
              key={amt}
              onClick={() => onChange(String(amt))}
              className="h-9 rounded-xl border border-border-light dark:border-border-dark text-sm font-medium text-text-secondary hover:border-brand-orange hover:text-brand-orange hover:bg-brand-orange/5 transition-all"
            >
              ₦{amt}
            </button>
          ))}
        </div>
      )}

      {/* Number grid */}
      <div className="grid grid-cols-3 gap-2">
        {KEYS.map((key) => (
          <button
            key={key}
            onClick={() => handleKey(key)}
            className={cn(
              "h-12 rounded-xl text-lg font-semibold transition-all active:scale-95",
              key === "⌫"
                ? "bg-red-50 dark:bg-red-900/20 text-danger hover:bg-red-100 dark:hover:bg-red-900/30 border border-red-200 dark:border-red-800"
                : "bg-gray-50 dark:bg-gray-800 text-text-primary dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 border border-border-light dark:border-border-dark"
            )}
          >
            {key === "⌫" ? <Delete className="h-5 w-5 mx-auto" /> : key}
          </button>
        ))}
      </div>
    </div>
  );
}
