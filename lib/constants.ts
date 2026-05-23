import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  ClipboardList,
  Users,
  CreditCard,
  Warehouse,
  BarChart3,
  UserCog,
  Settings,
  type LucideIcon,
} from "lucide-react";

export const APP_NAME = "AfroPOS";

export const CURRENCY = {
  code: "NGN",
  symbol: "₦",
};

export const TAX_RATE = 0.075;

export const PAYMENT_METHODS = ["Cash", "Card", "UPI", "Due"] as const;

export const ORDER_TYPES = ["Dine In", "Takeaway", "Delivery"] as const;

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number | string;
  children?: Omit<NavItem, "children">[];
}

export interface NavSection {
  section: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    section: "",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "POS", href: "/pos", icon: ShoppingCart, badge: 0 },
    ],
  },
  {
    section: "Catalog",
    items: [
      { label: "Products", href: "/products", icon: Package },
      { label: "Inventory", href: "/inventory", icon: Warehouse },
    ],
  },
  {
    section: "Operations",
    items: [
      { label: "Orders", href: "/orders", icon: ClipboardList, badge: 3 },
      { label: "Customers", href: "/customers", icon: Users },
      { label: "Payments", href: "/payments", icon: CreditCard, badge: "New" },
    ],
  },
  {
    section: "Back Office",
    items: [
      { label: "Reports", href: "/reports", icon: BarChart3 },
      { label: "Employees", href: "/employees", icon: UserCog },
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export const STATUS_CONFIG = {
  pending: { label: "Pending", bg: "bg-yellow-100 dark:bg-yellow-900/30", text: "text-yellow-700 dark:text-yellow-400" },
  preparing: { label: "Preparing", bg: "bg-blue-100 dark:bg-blue-900/30", text: "text-blue-700 dark:text-blue-400" },
  ready: { label: "Ready", bg: "bg-purple-100 dark:bg-purple-900/30", text: "text-purple-700 dark:text-purple-400" },
  completed: { label: "Completed", bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-700 dark:text-green-400" },
  cancelled: { label: "Cancelled", bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-700 dark:text-red-400" },
} as const;

export const PAYMENT_STATUS_CONFIG = {
  paid: { label: "Paid", bg: "bg-green-100 dark:bg-green-900/30", text: "text-green-700 dark:text-green-400" },
  due: { label: "Due", bg: "bg-red-100 dark:bg-red-900/30", text: "text-red-700 dark:text-red-400" },
  partial: { label: "Partial", bg: "bg-yellow-100 dark:bg-yellow-900/30", text: "text-yellow-700 dark:text-yellow-400" },
} as const;
