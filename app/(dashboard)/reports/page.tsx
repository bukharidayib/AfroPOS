"use client";

import { useState } from "react";
import { Download, TrendingUp, DollarSign, ShoppingCart, Users } from "lucide-react";
import { PageTransition } from "@/components/layout/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { SalesPieChart } from "@/components/charts/SalesPieChart";
import { revenueData, weeklyData, categoryRevenue, dashboardStats } from "@/lib/mock-data/dashboard";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

const DATE_RANGES = ["Today", "This Week", "This Month", "Last 3 Months", "This Year"];

export default function ReportsPage() {
  const [range, setRange] = useState("This Month");

  return (
    <PageTransition>
      <PageHeader
        title="Reports & Analytics"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Reports" }]}
        description="Track your business performance"
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
          </div>
        }
      />

      {/* Date range tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-none pb-1">
        {DATE_RANGES.map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all shrink-0",
              range === r
                ? "bg-brand-orange text-white shadow-orange-glow"
                : "bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-secondary hover:text-text-primary dark:hover:text-white hover:border-brand-orange/50"
            )}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Revenue" value={formatCurrency(dashboardStats.totalRevenue)} change={dashboardStats.revenueChange} icon={DollarSign} iconBg="bg-brand-orange/10" iconColor="text-brand-orange" />
        <StatCard title="Total Orders" value={dashboardStats.totalOrders} change={dashboardStats.ordersChange} icon={ShoppingCart} iconBg="bg-blue-100 dark:bg-blue-900/30" iconColor="text-blue-600" />
        <StatCard title="New Customers" value={dashboardStats.totalCustomers} change={dashboardStats.customersChange} icon={Users} iconBg="bg-green-100 dark:bg-green-900/30" iconColor="text-success" />
        <StatCard title="Avg Order Value" value={formatCurrency(dashboardStats.avgOrderValue)} change={dashboardStats.avgOrderChange} icon={TrendingUp} iconBg="bg-purple-100 dark:bg-purple-900/30" iconColor="text-purple-600" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue overview</CardDescription>
          </CardHeader>
          <CardContent>
            <RevenueChart data={revenueData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue by Category</CardTitle>
            <CardDescription>Breakdown by product type</CardDescription>
          </CardHeader>
          <CardContent>
            <SalesPieChart data={categoryRevenue} />
          </CardContent>
        </Card>
      </div>

      {/* Weekly performance */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Performance</CardTitle>
          <CardDescription>Day-by-day breakdown for this week</CardDescription>
        </CardHeader>
        <CardContent>
          <RevenueChart data={weeklyData} />
        </CardContent>
      </Card>
    </PageTransition>
  );
}
