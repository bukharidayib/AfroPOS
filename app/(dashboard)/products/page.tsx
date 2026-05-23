"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Search, Edit, Trash2, MoreHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layout/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { products } from "@/lib/mock-data/products";
import { categories } from "@/lib/mock-data/categories";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filtered = products.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === "all" || p.categoryId === categoryFilter;
    return matchSearch && matchCat;
  });

  return (
    <PageTransition>
      <PageHeader
        title="Products"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Products" }]}
        description={`${products.length} products in catalog`}
        action={
          <Button className="bg-brand-orange hover:bg-brand-orange/90 text-white">
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <Input
            placeholder="Search by name or SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Products grid/table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light dark:border-border-dark">
                <th className="text-left px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Product</th>
                <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary hidden sm:table-cell">SKU</th>
                <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary hidden md:table-cell">Category</th>
                <th className="text-right px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Price</th>
                <th className="text-center px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary hidden lg:table-cell">Stock</th>
                <th className="text-center px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary hidden sm:table-cell">Status</th>
                <th className="px-4 py-4 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light dark:divide-border-dark">
              {filtered.map((product, i) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-11 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0">
                        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="44px" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary dark:text-white">{product.name}</p>
                        <p className="text-xs text-text-secondary sm:hidden">{product.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-text-secondary hidden sm:table-cell">{product.sku}</td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <Badge variant="secondary">{product.category}</Badge>
                  </td>
                  <td className="px-4 py-4 text-sm font-semibold text-brand-orange text-right">{formatCurrency(product.price)}</td>
                  <td className="px-4 py-4 text-center hidden lg:table-cell">
                    <span className={cn(
                      "text-sm font-medium",
                      product.stock === 0 ? "text-danger" : product.stock <= 5 ? "text-warning" : "text-success"
                    )}>
                      {product.stock} {product.unit}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-center hidden sm:table-cell">
                    <Badge variant={product.isActive ? "success" : "secondary"}>
                      {product.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                  <td className="px-4 py-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2"><Edit className="h-4 w-4" /> Edit</DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-danger focus:text-danger"><Trash2 className="h-4 w-4" /> Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
