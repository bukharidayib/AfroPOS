"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  X,
  ShoppingBag,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_SECTIONS, type NavItem } from "@/lib/constants";
import { useUIStore } from "@/store/ui.store";
import { useAuthStore } from "@/store/auth.store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

function NavItemRow({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
  const hasChildren = item.children && item.children.length > 0;

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => setExpanded((p) => !p)}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group",
            isActive
              ? "bg-brand-orange/10 text-brand-orange"
              : "text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-text-primary dark:hover:text-white"
          )}
        >
          <item.icon className={cn("h-5 w-5 shrink-0", isActive ? "text-brand-orange" : "text-text-secondary group-hover:text-text-primary dark:group-hover:text-white")} />
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="flex-1 flex items-center justify-between overflow-hidden"
              >
                <span className="truncate">{item.label}</span>
                {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </motion.div>
            )}
          </AnimatePresence>
        </button>
        <AnimatePresence>
          {expanded && !collapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden ml-4 mt-1 space-y-1"
            >
              {item.children!.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all",
                    pathname === child.href
                      ? "text-brand-orange font-medium"
                      : "text-text-secondary hover:text-text-primary dark:hover:text-white"
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", pathname === child.href ? "bg-brand-orange" : "bg-gray-300 dark:bg-gray-600")} />
                  {child.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group relative",
        isActive
          ? "bg-brand-orange/10 text-brand-orange"
          : "text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-text-primary dark:hover:text-white"
      )}
    >
      {isActive && (
        <motion.div
          layoutId="activeNav"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-brand-orange rounded-r-full"
        />
      )}
      <item.icon className={cn("h-5 w-5 shrink-0 transition-colors", isActive ? "text-brand-orange" : "text-text-secondary group-hover:text-text-primary dark:group-hover:text-white")} />
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.15 }}
            className="flex-1 flex items-center justify-between overflow-hidden"
          >
            <span className="truncate">{item.label}</span>
            {item.badge !== undefined && item.badge !== 0 && (
              <Badge variant={typeof item.badge === "string" ? "new" : "default"} className="text-xs">
                {item.badge}
              </Badge>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Link>
  );
}

export function Sidebar() {
  const { isSidebarCollapsed, toggleSidebar } = useUIStore();
  const { user, logout } = useAuthStore();

  return (
    <motion.aside
      animate={{ width: isSidebarCollapsed ? 72 : 256 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="hidden md:flex flex-col fixed left-0 top-0 h-full bg-sidebar-light dark:bg-sidebar-dark border-r border-border-light dark:border-border-dark z-30 overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-border-light dark:border-border-dark shrink-0">
        <div className="h-9 w-9 bg-brand-orange rounded-xl flex items-center justify-center shrink-0">
          <ShoppingBag className="h-5 w-5 text-white" />
        </div>
        <AnimatePresence>
          {!isSidebarCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
              className="font-bold font-heading text-lg text-text-primary dark:text-white whitespace-nowrap"
            >
              AfroPOS
            </motion.span>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {!isSidebarCollapsed && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleSidebar}
              className="ml-auto p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-text-secondary transition-colors"
            >
              <X className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>
        {isSidebarCollapsed && (
          <button
            onClick={toggleSidebar}
            className="ml-auto p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-text-secondary transition-colors"
          >
            <Menu className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 space-y-1 scrollbar-none">
        {NAV_SECTIONS.map((section, si) => (
          <div key={si} className={si > 0 ? "pt-2" : ""}>
            <AnimatePresence>
              {!isSidebarCollapsed && section.section && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-text-secondary"
                >
                  {section.section}
                </motion.p>
              )}
            </AnimatePresence>
            {section.section && isSidebarCollapsed && <div className="my-2 h-px bg-border-light dark:bg-border-dark mx-2" />}
            {section.items.map((item) => (
              <NavItemRow key={item.href} item={item} collapsed={isSidebarCollapsed} />
            ))}
          </div>
        ))}
      </div>

      {/* User profile */}
      <div className="shrink-0 border-t border-border-light dark:border-border-dark p-3">
        <div className={cn("flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors", isSidebarCollapsed && "justify-center")}>
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarImage src={user?.avatar} />
            <AvatarFallback>{getInitials(user?.name ?? "User")}</AvatarFallback>
          </Avatar>
          <AnimatePresence>
            {!isSidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="flex-1 overflow-hidden"
              >
                <p className="text-sm font-medium text-text-primary dark:text-white truncate">{user?.name}</p>
                <p className="text-xs text-text-secondary truncate capitalize">{user?.role}</p>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {!isSidebarCollapsed && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={logout}
                className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-text-secondary hover:text-danger transition-colors"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}

// Mobile sidebar
export function MobileSidebar() {
  const { isMobileSidebarOpen, setMobileSidebarOpen } = useUIStore();
  const { user, logout } = useAuthStore();
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isMobileSidebarOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 md:hidden"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed left-0 top-0 h-full w-72 bg-sidebar-light dark:bg-sidebar-dark border-r border-border-light dark:border-border-dark z-50 flex flex-col md:hidden"
          >
            <div className="flex items-center gap-3 px-4 h-16 border-b border-border-light dark:border-border-dark">
              <div className="h-9 w-9 bg-brand-orange rounded-xl flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold font-heading text-lg text-text-primary dark:text-white">AfroPOS</span>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="ml-auto p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-text-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
              {NAV_SECTIONS.map((section, si) => (
                <div key={si} className={si > 0 ? "pt-2" : ""}>
                  {section.section && (
                    <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                      {section.section}
                    </p>
                  )}
                  {section.items.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileSidebarOpen(false)}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                          isActive
                            ? "bg-brand-orange/10 text-brand-orange"
                            : "text-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-text-primary dark:hover:text-white"
                        )}
                      >
                        <item.icon className={cn("h-5 w-5", isActive ? "text-brand-orange" : "")} />
                        {item.label}
                        {item.badge !== undefined && item.badge !== 0 && (
                          <Badge variant={typeof item.badge === "string" ? "new" : "default"} className="ml-auto text-xs">
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="shrink-0 border-t border-border-light dark:border-border-dark p-3">
              <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>{getInitials(user?.name ?? "User")}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-medium text-text-primary dark:text-white truncate">{user?.name}</p>
                  <p className="text-xs text-text-secondary capitalize">{user?.role}</p>
                </div>
                <button onClick={logout} className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-text-secondary hover:text-danger">
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
