"use client";

import { TrendingUp, TrendingDown, Minus, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  iconBg?: string;
  iconColor?: string;
  isLoading?: boolean;
  prefix?: string;
  suffix?: string;
}

export function StatCard({
  title,
  value,
  change,
  changeLabel = "vs last month",
  icon: Icon,
  iconBg = "bg-brand-orange/10",
  iconColor = "text-brand-orange",
  isLoading,
  prefix,
  suffix,
}: StatCardProps) {
  const isPositive = change !== undefined && change > 0;
  const isNeutral = change === undefined || change === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-card border border-border-light dark:border-border-dark"
    >
      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-8 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
      ) : (
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-text-secondary">{title}</p>
            <p className="text-2xl font-bold font-heading text-text-primary dark:text-white">
              {prefix}{typeof value === "number" ? value.toLocaleString() : value}{suffix}
            </p>
            {change !== undefined && (
              <div className="flex items-center gap-1.5">
                {isNeutral ? (
                  <Minus className="h-3.5 w-3.5 text-gray-400" />
                ) : isPositive ? (
                  <TrendingUp className="h-3.5 w-3.5 text-success" />
                ) : (
                  <TrendingDown className="h-3.5 w-3.5 text-danger" />
                )}
                <span
                  className={cn(
                    "text-xs font-medium",
                    isNeutral
                      ? "text-gray-400"
                      : isPositive
                      ? "text-success"
                      : "text-danger"
                  )}
                >
                  {isPositive ? "+" : ""}{change}%
                </span>
                <span className="text-xs text-text-secondary">{changeLabel}</span>
              </div>
            )}
          </div>
          <div className={cn("p-3 rounded-xl", iconBg)}>
            <Icon className={cn("h-6 w-6", iconColor)} />
          </div>
        </div>
      )}
    </motion.div>
  );
}
