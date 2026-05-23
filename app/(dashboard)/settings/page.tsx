"use client";

import { useState } from "react";
import { Building2, ShoppingBag, Printer, CreditCard, Users, Save, Camera } from "lucide-react";
import { PageTransition } from "@/components/layout/page-transition";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/store/auth.store";


export default function SettingsPage() {
  const { business } = useAuthStore();
  const [taxRate, setTaxRate] = useState(7.5);
  const [autoprint, setAutoprint] = useState(false);
  const [digitalReceipt, setDigitalReceipt] = useState(true);

  return (
    <PageTransition>
      <PageHeader
        title="Settings"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Settings" }]}
        description="Configure your POS system"
      />

      <Tabs defaultValue="business" className="space-y-6">
        <TabsList className="flex flex-wrap h-auto gap-1 bg-gray-100 dark:bg-gray-800 p-1">
          <TabsTrigger value="business" className="flex items-center gap-1.5 text-xs sm:text-sm">
            <Building2 className="h-4 w-4" />Business
          </TabsTrigger>
          <TabsTrigger value="pos" className="flex items-center gap-1.5 text-xs sm:text-sm">
            <ShoppingBag className="h-4 w-4" />POS
          </TabsTrigger>
          <TabsTrigger value="printer" className="flex items-center gap-1.5 text-xs sm:text-sm">
            <Printer className="h-4 w-4" />Printer
          </TabsTrigger>
          <TabsTrigger value="payment" className="flex items-center gap-1.5 text-xs sm:text-sm">
            <CreditCard className="h-4 w-4" />Payment
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-1.5 text-xs sm:text-sm">
            <Users className="h-4 w-4" />Users
          </TabsTrigger>
        </TabsList>

        {/* Business Profile */}
        <TabsContent value="business">
          <Card>
            <CardHeader>
              <CardTitle>Business Profile</CardTitle>
              <CardDescription>Manage your business information and branding</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Logo upload */}
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 bg-brand-orange rounded-2xl flex items-center justify-center">
                  <ShoppingBag className="h-10 w-10 text-white" />
                </div>
                <div>
                  <p className="font-medium text-text-primary dark:text-white">Business Logo</p>
                  <p className="text-sm text-text-secondary mb-2">PNG, JPG up to 2MB</p>
                  <Button variant="outline" size="sm">
                    <Camera className="h-4 w-4" />Upload Logo
                  </Button>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Business Name</Label>
                  <Input defaultValue={business?.name} />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input defaultValue={business?.phone} />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input defaultValue={business?.email} type="email" />
                </div>
                <div className="space-y-2">
                  <Label>Currency</Label>
                  <Input defaultValue={`${business?.currency} (${business?.currencySymbol})`} />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>Business Address</Label>
                  <Input defaultValue={business?.address} />
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-brand-orange hover:bg-brand-orange/90 text-white">
                  <Save className="h-4 w-4" />Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* POS Settings */}
        <TabsContent value="pos">
          <Card>
            <CardHeader>
              <CardTitle>POS Configuration</CardTitle>
              <CardDescription>Customize how your POS terminal operates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tax Rate (%)</Label>
                  <Input type="number" value={taxRate} onChange={(e) => setTaxRate(parseFloat(e.target.value))} />
                </div>
                <div className="space-y-2">
                  <Label>Default Order Type</Label>
                  <Input defaultValue="Dine In" />
                </div>
                <div className="space-y-2">
                  <Label>Receipt Header Message</Label>
                  <Input defaultValue="Thank you for dining with us!" />
                </div>
                <div className="space-y-2">
                  <Label>Receipt Footer Message</Label>
                  <Input defaultValue="Visit us again soon!" />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                {[
                  { label: "Auto-print KOT on order", desc: "Automatically send to kitchen printer", value: autoprint, onChange: setAutoprint },
                  { label: "Digital receipts", desc: "Allow sending receipts via SMS or email", value: digitalReceipt, onChange: setDigitalReceipt },
                ].map((setting) => (
                  <div key={setting.label} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-text-primary dark:text-white">{setting.label}</p>
                      <p className="text-sm text-text-secondary">{setting.desc}</p>
                    </div>
                    <Switch checked={setting.value} onCheckedChange={setting.onChange} />
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Button className="bg-brand-orange hover:bg-brand-orange/90 text-white">
                  <Save className="h-4 w-4" />Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Printer Settings */}
        <TabsContent value="printer">
          <Card>
            <CardHeader>
              <CardTitle>Printer Settings</CardTitle>
              <CardDescription>Configure receipt and KOT printers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Printer Type</Label>
                  <Input defaultValue="Thermal (80mm)" />
                </div>
                <div className="space-y-2">
                  <Label>Paper Size</Label>
                  <Input defaultValue="80mm" />
                </div>
                <div className="space-y-2">
                  <Label>Printer IP Address</Label>
                  <Input defaultValue="192.168.1.100" />
                </div>
                <div className="space-y-2">
                  <Label>Port</Label>
                  <Input defaultValue="9100" />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline">Test Print</Button>
                <Button className="bg-brand-orange hover:bg-brand-orange/90 text-white">
                  <Save className="h-4 w-4" />Save
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Settings */}
        <TabsContent value="payment">
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
              <CardDescription>Enable and configure accepted payment methods</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { method: "Cash", desc: "Accept physical cash payments", enabled: true },
                { method: "Card", desc: "Accept debit/credit card via POS terminal", enabled: true },
                { method: "UPI / QR Code", desc: "Accept mobile payments via QR code", enabled: true },
                { method: "Due / Credit", desc: "Allow customers to pay on account", enabled: true },
              ].map((pm) => (
                <div key={pm.method} className="flex items-center justify-between p-4 border border-border-light dark:border-border-dark rounded-xl">
                  <div>
                    <p className="font-medium text-text-primary dark:text-white">{pm.method}</p>
                    <p className="text-sm text-text-secondary">{pm.desc}</p>
                  </div>
                  <Switch defaultChecked={pm.enabled} />
                </div>
              ))}
              <div className="flex justify-end">
                <Button className="bg-brand-orange hover:bg-brand-orange/90 text-white">
                  <Save className="h-4 w-4" />Save
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users */}
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>Users & Roles</CardTitle>
              <CardDescription>Manage staff access and permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: "Saiful Talukdar", email: "saiful@afropos.com", role: "Admin", active: true },
                  { name: "Amina Cashier", email: "amina@afropos.com", role: "Cashier", active: true },
                  { name: "John Manager", email: "john@afropos.com", role: "Manager", active: false },
                ].map((user) => (
                  <div key={user.email} className="flex items-center justify-between p-4 border border-border-light dark:border-border-dark rounded-xl">
                    <div>
                      <p className="font-medium text-text-primary dark:text-white">{user.name}</p>
                      <p className="text-sm text-text-secondary">{user.email}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium text-brand-orange bg-brand-orange/10 px-2 py-1 rounded-full">{user.role}</span>
                      <Switch defaultChecked={user.active} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <Button variant="outline" className="w-full border-dashed border-brand-orange text-brand-orange hover:bg-brand-orange/5">
                  + Add New User
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </PageTransition>
  );
}
