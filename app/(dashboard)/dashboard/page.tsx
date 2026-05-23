"use client";

import { DollarSign, ShoppingCart, Users, TrendingUp, AlertTriangle, ArrowUpRight } from "lucide-react";
import { PageTransition } from "@/components/layout/page-transition";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { SalesPieChart } from "@/components/charts/SalesPieChart";
import { PageHeader } from "@/components/ui/page-header";
import { dashboardStats, revenueData, topProducts, categoryRevenue, stockAlerts } from "@/lib/mock-data/dashboard";
import { orders } from "@/lib/mock-data/orders";
import { STATUS_CONFIG, PAYMENT_STATUS_CONFIG } from "@/lib/constants";
import { formatCurrency, formatTime } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export default function DashboardPage() {
  const recentOrders = orders.slice(0, 6);

  return (
    <PageTransition>
      <PageHeader
        title="Dashboard"
        breadcrumbs={[{ label: "Dashboard" }]}
        action={
          <div className="text-sm text-text-secondary">
            Today, {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </div>
        }
      />

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(dashboardStats.totalRevenue)}
          change={dashboardStats.revenueChange}
          icon={DollarSign}
          iconBg="bg-brand-orange/10"
          iconColor="text-brand-orange"
        />
        <StatCard
          title="Total Orders"
          value={dashboardStats.totalOrders.toLocaleString()}
          change={dashboardStats.ordersChange}
          icon={ShoppingCart}
          iconBg="bg-blue-100 dark:bg-blue-900/30"
          iconColor="text-blue-600 dark:text-blue-400"
        />
        <StatCard
          title="Total Customers"
          value={dashboardStats.totalCustomers}
          change={dashboardStats.customersChange}
          icon={Users}
          iconBg="bg-green-100 dark:bg-green-900/30"
          iconColor="text-success"
        />
        <StatCard
          title="Avg Order Value"
          value={formatCurrency(dashboardStats.avgOrderValue)}
          change={dashboardStats.avgOrderChange}
          icon={TrendingUp}
          iconBg="bg-purple-100 dark:bg-purple-900/30"
          iconColor="text-purple-600 dark:text-purple-400"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Revenue Overview</CardTitle>
                <CardDescription>Monthly revenue for the last 12 months</CardDescription>
              </div>
              <Badge variant="success" className="font-medium">+{dashboardStats.revenueChange}%</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <RevenueChart data={revenueData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
            <CardDescription>Revenue breakdown by product category</CardDescription>
          </CardHeader>
          <CardContent>
            <SalesPieChart data={categoryRevenue} />
          </CardContent>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent orders */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Latest transactions today</CardDescription>
              </div>
              <Link href="/orders" className="text-sm text-brand-orange hover:underline flex items-center gap-1">
                View all <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border-light dark:divide-border-dark">
              {recentOrders.map((order) => {
                const statusStyle = STATUS_CONFIG[order.status];
                const payStyle = PAYMENT_STATUS_CONFIG[order.paymentStatus];
                return (
                  <div key={order.id} className="flex items-center gap-4 px-6 py-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary dark:text-white">{order.orderNumber}</p>
                      <p className="text-xs text-text-secondary">{order.customerName ?? order.orderType} · {formatTime(order.createdAt)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
                        {statusStyle.label}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${payStyle.bg} ${payStyle.text}`}>
                        {payStyle.label}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-text-primary dark:text-white w-20 text-right">{formatCurrency(order.total)}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Top products + alerts */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Products</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border-light dark:divide-border-dark">
                {topProducts.slice(0, 4).map((product, i) => (
                  <div key={product.id} className="flex items-center gap-3 px-6 py-3">
                    <span className="text-sm font-bold text-text-secondary w-4">{i + 1}</span>
                    <div className="relative h-10 w-10 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0">
                      <Image src={product.image} alt={product.name} fill className="object-cover" sizes="40px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary dark:text-white truncate">{product.name}</p>
                      <p className="text-xs text-text-secondary">{product.sales} sold</p>
                    </div>
                    <TrendingUp className={`h-4 w-4 ${product.trend === "up" ? "text-success" : "text-danger rotate-180"}`} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {stockAlerts.length > 0 && (
            <Card className="border-warning">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-warning">
                  <AlertTriangle className="h-4 w-4" />
                  Low Stock Alerts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {stockAlerts.map((alert) => (
                  <div key={alert.productId} className="flex items-center justify-between text-sm">
                    <span className="text-text-primary dark:text-white truncate flex-1">{alert.productName}</span>
                    <Badge variant="destructive" className="ml-2 shrink-0">{alert.currentStock} left</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
