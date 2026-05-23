import { type ReactNode } from "react";
import { Sidebar, MobileSidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";

// POS layout — no outer padding, no outer scroll, full height
export default function POSLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-bg-light dark:bg-bg-dark overflow-hidden">
      <Sidebar />
      <MobileSidebar />

      <div className="flex-1 flex flex-col min-w-0 md:ml-64 overflow-hidden transition-all duration-200">
        <Navbar />
        <main className="flex-1 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
