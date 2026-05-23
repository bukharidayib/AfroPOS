"use client";

import { DollarSign, CreditCard, Banknote, QrCode, Clock } from "lucide-react";
import { PageTransition } from "@/components/layout/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/ui/stat-card";
import { orders } from "@/lib/mock-data/orders";
import { formatCurrency, formatTime } from "@/lib/utils";
import { PAYMENT_STATUS_CONFIG } from "@/lib/constants";

export default function PaymentsPage() {
  const totalRevenue = orders.filter(o => o.paymentStatus === "paid").reduce((s, o) => s + o.total, 0);
  const dueRevenue = orders.filter(o => o.paymentStatus === "due").reduce((s, o) => s + o.total, 0);

  const byMethod = {
    Cash: orders.filter(o => o.paymentMethod === "Cash").reduce((s, o) => s + o.total, 0),
    Card: orders.filter(o => o.paymentMethod === "Card").reduce((s, o) => s + o.total, 0),
    UPI: orders.filter(o => o.paymentMethod === "UPI").reduce((s, o) => s + o.total, 0),
    Due: orders.filter(o => o.paymentMethod === "Due").reduce((s, o) => s + o.total, 0),
  };

  return (
    <PageTransition>
      <PageHeader
        title="Payments"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Payments" }]}
        description="Track all payment transactions"
      />

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Collected" value={formatCurrency(totalRevenue)} icon={DollarSign} iconBg="bg-green-100 dark:bg-green-900/30" iconColor="text-success" />
        <StatCard title="Due Payments" value={formatCurrency(dueRevenue)} icon={Clock} iconBg="bg-red-100 dark:bg-red-900/30" iconColor="text-danger" />
        <StatCard title="Card Payments" value={formatCurrency(byMethod.Card)} icon={CreditCard} iconBg="bg-blue-100 dark:bg-blue-900/30" iconColor="text-blue-600" />
        <StatCard title="Cash Payments" value={formatCurrency(byMethod.Cash)} icon={Banknote} iconBg="bg-brand-orange/10" iconColor="text-brand-orange" />
      </div>

      {/* Method breakdown */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {(["Cash", "Card", "UPI", "Due"] as const).map((method) => {
          const icons = { Cash: Banknote, Card: CreditCard, UPI: QrCode, Due: Clock };
          const Icon = icons[method];
          const count = orders.filter(o => o.paymentMethod === method).length;
          const total = byMethod[method];
          const pct = ((total / orders.reduce((s, o) => s + o.total, 0)) * 100).toFixed(1);
          return (
            <Card key={method} className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 bg-brand-orange/10 rounded-xl">
                  <Icon className="h-5 w-5 text-brand-orange" />
                </div>
                <p className="font-semibold text-text-primary dark:text-white">{method}</p>
              </div>
              <p className="text-2xl font-bold font-heading text-text-primary dark:text-white">{formatCurrency(total)}</p>
              <div className="flex items-center justify-between mt-2 text-xs text-text-secondary">
                <span>{count} transactions</span>
                <span className="font-medium text-brand-orange">{pct}%</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Transactions table */}
      <Card>
        <CardHeader><CardTitle>Recent Transactions</CardTitle></CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-light dark:border-border-dark">
                  <th className="text-left px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Order</th>
                  <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary hidden sm:table-cell">Customer</th>
                  <th className="text-left px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Method</th>
                  <th className="text-center px-4 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Status</th>
                  <th className="text-right px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light dark:divide-border-dark">
                {orders.map((order) => {
                  const payStyle = PAYMENT_STATUS_CONFIG[order.paymentStatus];
                  return (
                    <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-text-primary dark:text-white">{order.orderNumber}</p>
                        <p className="text-xs text-text-secondary">{formatTime(order.createdAt)}</p>
                      </td>
                      <td className="px-4 py-4 text-sm text-text-secondary hidden sm:table-cell">{order.customerName ?? "Walk-in"}</td>
                      <td className="px-4 py-4">
                        <Badge variant="secondary">{order.paymentMethod}</Badge>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${payStyle.bg} ${payStyle.text}`}>
                          {payStyle.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-bold text-text-primary dark:text-white">{formatCurrency(order.total)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </PageTransition>
  );
}
