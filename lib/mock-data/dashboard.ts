import type { DashboardStats, RevenueDataPoint, TopProduct, StockAlert } from "@/types";

export const dashboardStats: DashboardStats = {
  totalRevenue: 2847500,
  revenueChange: 12.5,
  totalOrders: 1243,
  ordersChange: 8.2,
  totalCustomers: 384,
  customersChange: 15.7,
  avgOrderValue: 2290,
  avgOrderChange: 4.1,
};

export const revenueData: RevenueDataPoint[] = [
  { date: "Jan", revenue: 185000, orders: 82 },
  { date: "Feb", revenue: 210000, orders: 95 },
  { date: "Mar", revenue: 195000, orders: 88 },
  { date: "Apr", revenue: 248000, orders: 112 },
  { date: "May", revenue: 225000, orders: 101 },
  { date: "Jun", revenue: 285000, orders: 128 },
  { date: "Jul", revenue: 310000, orders: 139 },
  { date: "Aug", revenue: 295000, orders: 133 },
  { date: "Sep", revenue: 320000, orders: 144 },
  { date: "Oct", revenue: 345000, orders: 155 },
  { date: "Nov", revenue: 298000, orders: 134 },
  { date: "Dec", revenue: 420000, orders: 189 },
];

export const weeklyData: RevenueDataPoint[] = [
  { date: "Mon", revenue: 45000, orders: 20 },
  { date: "Tue", revenue: 52000, orders: 23 },
  { date: "Wed", revenue: 48000, orders: 21 },
  { date: "Thu", revenue: 61000, orders: 27 },
  { date: "Fri", revenue: 75000, orders: 33 },
  { date: "Sat", revenue: 89000, orders: 40 },
  { date: "Sun", revenue: 67000, orders: 30 },
];

export const topProducts: TopProduct[] = [
  { id: "p6", name: "Margherita Pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&q=80", sales: 234, revenue: 819000, trend: "up" },
  { id: "p4", name: "Chicken Burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&q=80", sales: 198, revenue: 435600, trend: "up" },
  { id: "p1", name: "Jollof Rice", image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=100&q=80", sales: 312, revenue: 468000, trend: "down" },
  { id: "p11", name: "Fresh Orange Juice", image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=100&q=80", sales: 456, revenue: 364800, trend: "up" },
  { id: "p9", name: "Greek Salad", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=100&q=80", sales: 167, revenue: 233800, trend: "down" },
];

export const categoryRevenue = [
  { name: "Pizza", value: 35, color: "#F97316" },
  { name: "Burgers", value: 25, color: "#0F172A" },
  { name: "Rice", value: 20, color: "#22C55E" },
  { name: "Beverages", value: 12, color: "#FACC15" },
  { name: "Others", value: 8, color: "#6B7280" },
];

export const stockAlerts: StockAlert[] = [
  { productId: "p24", productName: "Veggie Burger", currentStock: 3, reorderPoint: 10, category: "Burgers" },
  { productId: "p23", productName: "BBQ Chicken Pizza", currentStock: 8, reorderPoint: 15, category: "Pizza" },
  { productId: "p17", productName: "Vegetable Pizza", currentStock: 10, reorderPoint: 15, category: "Pizza" },
];
