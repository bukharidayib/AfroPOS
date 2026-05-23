"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, AlertTriangle, Package, TrendingDown } from "lucide-react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layout/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { StockBarChart } from "@/components/charts/StockBarChart";
import { products } from "@/lib/mock-data/products";
import { stockAlerts } from "@/lib/mock-data/dashboard";
import { cn } from "@/lib/utils";

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const filtered = products.filter((p) =>
    !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 5).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;
  const totalUnits = products.reduce((s, p) => s + p.stock, 0);

  const chartData = products.slice(0, 8).map((p) => ({
    name: p.name.split(" ")[0],
    stock: p.stock,
    reorderPoint: 10,
  }));

  return (
    <PageTransition>
      <PageHeader
        title="Inventory"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Inventory" }]}
        description="Track and manage your stock levels"
      />

      {/* Alert banner */}
      {(lowStockCount > 0 || outOfStockCount > 0) && (
        <div className="flex items-center gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-2xl mb-6">
          <AlertTriangle className="h-5 w-5 text-warning shrink-0" />
          <div>
            <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-300">
              Stock Alert: {outOfStockCount} out of stock, {lowStockCount} low stock
            </p>
            <p className="text-xs text-yellow-600 dark:text-yellow-400">Review and reorder items to avoid shortages</p>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Products" value={products.length} icon={Package} iconBg="bg-blue-100 dark:bg-blue-900/30" iconColor="text-blue-600" />
        <StatCard title="Total Units" value={totalUnits.toLocaleString()} icon={Package} iconBg="bg-green-100 dark:bg-green-900/30" iconColor="text-success" />
        <StatCard title="Low Stock" value={lowStockCount} icon={AlertTriangle} iconBg="bg-yellow-100 dark:bg-yellow-900/30" iconColor="text-warning" />
        <StatCard title="Out of Stock" value={outOfStockCount} icon={TrendingDown} iconBg="bg-red-100 dark:bg-red-900/30" iconColor="text-danger" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stock chart */}
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Stock Levels (Top 8 Products)</CardTitle></CardHeader>
          <CardContent>
            <StockBarChart data={chartData} />
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card>
          <CardHeader><CardTitle className="text-warning flex items-center gap-2"><AlertTriangle className="h-4 w-4" />Low Stock Items</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {stockAlerts.map((alert) => (
              <div key={alert.productId} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-text-primary dark:text-white truncate flex-1">{alert.productName}</span>
                  <Badge variant={alert.currentStock === 0 ? "destructive" : "warning"}>{alert.currentStock} left</Badge>
                </div>
                <Progress value={(alert.currentStock / alert.reorderPoint) * 100} className="h-1.5" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Full table */}
      <Card className="mt-6">
        <div className="p-4 border-b border-border-light dark:border-border-dark">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
            <Input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light dark:border-border-dark">
                <th className="text-left px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Product</th>
                <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary hidden sm:table-cell">SKU</th>
                <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary hidden md:table-cell">Category</th>
                <th className="text-right px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Stock</th>
                <th className="text-right px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary hidden lg:table-cell">Unit</th>
                <th className="text-center px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light dark:divide-border-dark">
              {filtered.map((product, i) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0">
                        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="40px" />
                      </div>
                      <p className="text-sm font-medium text-text-primary dark:text-white">{product.name}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-secondary hidden sm:table-cell">{product.sku}</td>
                  <td className="px-4 py-3 hidden md:table-cell"><Badge variant="secondary">{product.category}</Badge></td>
                  <td className="px-4 py-3 text-right">
                    <span className={cn("text-sm font-bold", product.stock === 0 ? "text-danger" : product.stock <= 5 ? "text-warning" : "text-success")}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-text-secondary hidden lg:table-cell">{product.unit}</td>
                  <td className="px-6 py-3 text-center">
                    <Badge variant={product.stock === 0 ? "destructive" : product.stock <= 5 ? "warning" : "success"}>
                      {product.stock === 0 ? "Out of Stock" : product.stock <= 5 ? "Low Stock" : "In Stock"}
                    </Badge>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </PageTransition>
  );
}
