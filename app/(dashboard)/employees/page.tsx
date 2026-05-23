"use client";

import { Plus, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layout/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { getInitials } from "@/lib/utils";

const employees = [
  { id: "e1", name: "Saiful Talukdar", email: "saiful@afropos.com", phone: "+234 801 234 5678", role: "admin" as const, isActive: true },
  { id: "e2", name: "Amina Cashier", email: "amina@afropos.com", phone: "+234 802 345 6789", role: "cashier" as const, isActive: true },
  { id: "e3", name: "John Manager", email: "john@afropos.com", phone: "+234 803 456 7890", role: "manager" as const, isActive: false },
  { id: "e4", name: "Blessing Waiter", email: "blessing@afropos.com", phone: "+234 804 567 8901", role: "waiter" as const, isActive: true },
];

const roleColors: Record<string, string> = {
  admin: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400",
  manager: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
  cashier: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
  waiter: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
};

export default function EmployeesPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Employees"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Employees" }]}
        description={`${employees.length} staff members`}
        action={
          <Button className="bg-brand-orange hover:bg-brand-orange/90 text-white">
            <Plus className="h-4 w-4" />Add Employee
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {employees.map((emp, i) => (
          <motion.div key={emp.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="p-5 hover:shadow-soft transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="text-sm font-bold">{getInitials(emp.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-text-primary dark:text-white">{emp.name}</p>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${roleColors[emp.role]}`}>{emp.role}</span>
                  </div>
                </div>
                <Switch defaultChecked={emp.isActive} />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <Mail className="h-3.5 w-3.5" />{emp.email}
                </div>
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <Phone className="h-3.5 w-3.5" />{emp.phone}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </PageTransition>
  );
}
