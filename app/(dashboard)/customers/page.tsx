"use client";

import { useState } from "react";
import { Search, Plus, Phone, Mail, Star } from "lucide-react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layout/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { customers } from "@/lib/mock-data/customers";
import { formatCurrency, getInitials } from "@/lib/utils";

export default function CustomersPage() {
  const [search, setSearch] = useState("");

  const filtered = customers.filter((c) => {
    return !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search) || (c.email ?? "").toLowerCase().includes(search.toLowerCase());
  });


  return (
    <PageTransition>
      <PageHeader
        title="Customers"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Customers" }]}
        description={`${customers.length} registered customers`}
        action={
          <Button className="bg-brand-orange hover:bg-brand-orange/90 text-white">
            <Plus className="h-4 w-4" />
            Add Customer
          </Button>
        }
      />

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Customers", value: customers.length, color: "text-brand-orange" },
          { label: "Active Today", value: 12, color: "text-success" },
          { label: "With Due Payments", value: customers.filter((c) => c.dueAmount > 0).length, color: "text-danger" },
          { label: "Loyalty Members", value: customers.filter((c) => c.loyaltyPoints > 200).length, color: "text-purple-500" },
        ].map((stat) => (
          <Card key={stat.label} className="p-4">
            <p className={`text-2xl font-bold font-heading ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-text-secondary mt-1">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
        <Input placeholder="Search customers..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {/* Customer cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((customer, i) => (
          <motion.div
            key={customer.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-5 hover:shadow-soft transition-shadow cursor-pointer">
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12 shrink-0">
                  <AvatarFallback className="text-sm font-bold">{getInitials(customer.name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-text-primary dark:text-white truncate">{customer.name}</p>
                    {customer.dueAmount > 0 && (
                      <Badge variant="destructive" className="shrink-0">Due</Badge>
                    )}
                  </div>
                  <div className="space-y-0.5 mt-1">
                    <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                      <Phone className="h-3 w-3" />{customer.phone}
                    </div>
                    {customer.email && (
                      <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                        <Mail className="h-3 w-3" /><span className="truncate">{customer.email}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {/* Loyalty points */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="flex items-center gap-1 text-text-secondary"><Star className="h-3 w-3 text-warning" /> Loyalty Points</span>
                    <span className="font-semibold text-text-primary dark:text-white">{customer.loyaltyPoints.toLocaleString()} pts</span>
                  </div>
                  <Progress value={Math.min((customer.loyaltyPoints / 1500) * 100, 100)} className="h-1.5" />
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <p className="text-xs text-text-secondary">Total Spent</p>
                    <p className="font-bold text-text-primary dark:text-white">{formatCurrency(customer.totalPurchases)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-text-secondary">Orders</p>
                    <p className="font-bold text-text-primary dark:text-white">{customer.totalOrders}</p>
                  </div>
                  {customer.dueAmount > 0 && (
                    <div className="text-right">
                      <p className="text-xs text-text-secondary">Due</p>
                      <p className="font-bold text-danger">{formatCurrency(customer.dueAmount)}</p>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </PageTransition>
  );
}
