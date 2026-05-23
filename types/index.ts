export type PaymentMethod = "Cash" | "Card" | "UPI" | "Due";
export type OrderType = "Dine In" | "Takeaway" | "Delivery";
export type OrderStatus = "pending" | "preparing" | "ready" | "completed" | "cancelled";
export type PaymentStatus = "paid" | "due" | "partial";

export interface Category {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  productCount?: number;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  originalPrice?: number;
  category: string;
  categoryId: string;
  image: string;
  stock: number;
  unit: string;
  isActive: boolean;
  description?: string;
  brand?: string;
  tags?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  notes?: string;
  discount?: number;
}

export interface SplitPayment {
  method: PaymentMethod;
  amount: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  orderType: OrderType;
  customerId?: string;
  customerName?: string;
  tableNumber?: string;
  createdAt: string;
  updatedAt: string;
  note?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
  loyaltyPoints: number;
  totalPurchases: number;
  totalOrders: number;
  dueAmount: number;
  address?: string;
  createdAt: string;
  lastVisit?: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "cashier" | "manager" | "waiter";
  avatar?: string;
  isActive: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Employee["role"];
  avatar?: string;
  businessId: string;
}

export interface Business {
  id: string;
  name: string;
  logo?: string;
  address: string;
  phone: string;
  email: string;
  taxRate: number;
  currency: string;
  currencySymbol: string;
}

export interface DashboardStats {
  totalRevenue: number;
  revenueChange: number;
  totalOrders: number;
  ordersChange: number;
  totalCustomers: number;
  customersChange: number;
  avgOrderValue: number;
  avgOrderChange: number;
}

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  orders: number;
}

export interface TopProduct {
  id: string;
  name: string;
  image: string;
  sales: number;
  revenue: number;
  trend: "up" | "down";
}

export interface StockAlert {
  productId: string;
  productName: string;
  currentStock: number;
  reorderPoint: number;
  category: string;
}
