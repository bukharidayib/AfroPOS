"use client";

import { useTheme } from "next-themes";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from "recharts";

interface StockBarChartProps {
  data: Array<{ name: string; stock: number; reorderPoint: number }>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl p-3 shadow-modal text-sm">
        <p className="font-semibold text-text-primary dark:text-white mb-1">{label}</p>
        <p className="text-brand-orange">Stock: {payload[0]?.value} units</p>
      </div>
    );
  }
  return null;
}

export function StockBarChart({ data }: StockBarChartProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const gridColor = isDark ? "#1E293B" : "#F3F4F6";
  const textColor = isDark ? "#6B7280" : "#9CA3AF";

  return (
    <div className="h-[240px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="name" tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: textColor, fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={10} stroke="#FACC15" strokeDasharray="3 3" label={{ value: "Reorder", fill: textColor, fontSize: 11 }} />
          <Bar dataKey="stock" fill="#F97316" radius={[6, 6, 0, 0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
