"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Bell,
  Search,
  Sun,
  Moon,
  Menu,
  ShoppingCart,
  Check,
  Settings,
  User,
  LogOut,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUIStore } from "@/store/ui.store";
import { useAuthStore } from "@/store/auth.store";
import { useCartCount } from "@/store/cart.store";
import { getInitials } from "@/lib/utils";
import { cn } from "@/lib/utils";
import Link from "next/link";

const notifications = [
  { id: 1, title: "New order received", desc: "Order #10243 from Zainab Ibrahim", time: "2 min ago", read: false, icon: ShoppingCart },
  { id: 2, title: "Low stock alert", desc: "Veggie Burger has only 3 units left", time: "15 min ago", read: false, icon: Package },
  { id: 3, title: "Payment received", desc: "₦45,000 from Chidi Nwosu", time: "1h ago", read: true, icon: Check },
];

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const { setMobileSidebarOpen } = useUIStore();
  const { user, logout } = useAuthStore();
  const cartCount = useCartCount();
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-20 h-16 flex items-center gap-4 px-4 md:px-6 bg-white/80 dark:bg-bg-dark/80 backdrop-blur-md border-b border-border-light dark:border-border-dark">
      {/* Mobile menu button */}
      <button
        onClick={() => setMobileSidebarOpen(true)}
        className="md:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-text-secondary transition-colors"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <div className="hidden sm:flex flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search products, orders, customers... (Ctrl+/)"
            className="w-full h-9 pl-9 pr-4 rounded-xl bg-gray-100 dark:bg-gray-800 border-0 text-sm text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-orange/30 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Cart count badge */}
        {cartCount > 0 && (
          <Link href="/pos">
            <Button variant="outline" size="icon-sm" className="relative">
              <ShoppingCart className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-brand-orange text-white text-xs rounded-full flex items-center justify-center font-medium">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            </Button>
          </Link>
        )}

        {/* Dark mode toggle */}
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="text-text-secondary"
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>

        {/* Notifications */}
        <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon-sm" className="relative text-text-secondary">
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-brand-orange text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {unreadCount}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Notifications</span>
              {unreadCount > 0 && <Badge variant="default">{unreadCount} new</Badge>}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.map((n) => (
              <DropdownMenuItem key={n.id} className={cn("flex items-start gap-3 p-3 cursor-pointer", !n.read && "bg-brand-orange/5")}>
                <div className={cn("p-2 rounded-xl mt-0.5 shrink-0", n.read ? "bg-gray-100 dark:bg-gray-800" : "bg-brand-orange/10")}>
                  <n.icon className={cn("h-3.5 w-3.5", n.read ? "text-text-secondary" : "text-brand-orange")} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn("text-sm font-medium", !n.read && "text-text-primary dark:text-white")}>{n.title}</p>
                  <p className="text-xs text-text-secondary truncate">{n.desc}</p>
                  <p className="text-xs text-text-secondary mt-0.5">{n.time}</p>
                </div>
                {!n.read && <div className="h-2 w-2 rounded-full bg-brand-orange mt-1.5 shrink-0" />}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-center text-sm text-brand-orange font-medium justify-center">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback className="text-xs">{getInitials(user?.name ?? "U")}</AvatarFallback>
              </Avatar>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-text-primary dark:text-white leading-none">{user?.name}</p>
                <p className="text-xs text-text-secondary capitalize">{user?.role}</p>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>{user?.email}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings" className="flex items-center gap-2">
                <User className="h-4 w-4" /> Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings" className="flex items-center gap-2">
                <Settings className="h-4 w-4" /> Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="text-danger focus:text-danger focus:bg-red-50 dark:focus:bg-red-900/20">
              <LogOut className="h-4 w-4 mr-2" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
