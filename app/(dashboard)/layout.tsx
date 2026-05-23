import { type ReactNode } from "react";
import { Sidebar, MobileSidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-bg-light dark:bg-bg-dark overflow-hidden">
      <Sidebar />
      <MobileSidebar />

      {/* Main content area — offset by sidebar width */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-64 transition-all duration-200">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 scrollbar-thin">
          {children}
        </main>
      </div>
    </div>
  );
}
