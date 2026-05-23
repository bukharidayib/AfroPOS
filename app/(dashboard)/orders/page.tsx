"use client";

import { useState } from "react";
import { Search, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layout/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { orders } from "@/lib/mock-data/orders";
import { STATUS_CONFIG, PAYMENT_STATUS_CONFIG } from "@/lib/constants";
import { formatCurrency, formatTime } from "@/lib/utils";

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = orders.filter((o) => {
    const matchSearch = !search || o.orderNumber.toLowerCase().includes(search.toLowerCase()) || (o.customerName ?? "").toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <PageTransition>
      <PageHeader
        title="Orders"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Orders" }]}
        description={`${orders.length} total orders`}
      />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <Input placeholder="Search order or customer..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="preparing">Preparing</SelectItem>
            <SelectItem value="ready">Ready</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-light dark:border-border-dark">
                <th className="text-left px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Order</th>
                <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary hidden sm:table-cell">Customer</th>
                <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary hidden md:table-cell">Type</th>
                <th className="text-center px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Status</th>
                <th className="text-center px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary hidden sm:table-cell">Payment</th>
                <th className="text-right px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Total</th>
                <th className="px-4 py-4 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light dark:divide-border-dark">
              {filtered.map((order, i) => {
                const statusStyle = STATUS_CONFIG[order.status];
                const payStyle = PAYMENT_STATUS_CONFIG[order.paymentStatus];
                return (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-text-primary dark:text-white">{order.orderNumber}</p>
                      <p className="text-xs text-text-secondary">{formatTime(order.createdAt)}</p>
                    </td>
                    <td className="px-4 py-4 text-sm text-text-secondary hidden sm:table-cell">
                      {order.customerName ?? <span className="italic">Walk-in</span>}
                      {order.tableNumber && <span className="ml-1 text-xs">({order.tableNumber})</span>}
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <Badge variant="secondary">{order.orderType}</Badge>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                        {statusStyle.label}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center hidden sm:table-cell">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${payStyle.bg} ${payStyle.text}`}>
                        {payStyle.label}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right text-sm font-bold text-text-primary dark:text-white">
                      {formatCurrency(order.total)}
                    </td>
                    <td className="px-4 py-4">
                      <Button variant="ghost" size="icon-sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-border-light dark:border-border-dark">
          <p className="text-sm text-text-secondary">Showing {filtered.length} of {orders.length} orders</p>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon-sm"><ChevronLeft className="h-4 w-4" /></Button>
            <Button variant="outline" size="icon-sm" className="bg-brand-orange text-white border-brand-orange">1</Button>
            <Button variant="outline" size="icon-sm"><ChevronRight className="h-4 w-4" /></Button>
          </div>
        </div>
      </Card>
    </PageTransition>
  );
}
