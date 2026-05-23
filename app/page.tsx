import Link from "next/link";
import {
  ShoppingBag, BarChart3, Users, Package, CreditCard, Printer,
  Smartphone, Globe, Star, Check, ArrowRight, Zap, Shield, Clock,
  ChevronRight, TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: ShoppingBag, title: "Smart POS Terminal", desc: "Lightning-fast checkout with intuitive product search, categories, and a beautiful cart experience." },
  { icon: BarChart3, title: "Real-time Analytics", desc: "Track revenue, orders, and customer trends with stunning charts and exportable reports." },
  { icon: Package, title: "Inventory Management", desc: "Never run out of stock. Get low-stock alerts, track units, and manage suppliers." },
  { icon: Users, title: "Customer Management", desc: "Build loyalty with customer profiles, purchase history, and points tracking." },
  { icon: CreditCard, title: "Multiple Payments", desc: "Accept Cash, Card, UPI, and credit (Due) payments with split bill support." },
  { icon: Printer, title: "Receipt & KOT Printing", desc: "Instantly print kitchen orders and beautiful customer receipts via thermal printers." },
];

const testimonials = [
  { name: "Adaeze Okonkwo", role: "Owner, Mama's Kitchen Lagos", rating: 5, text: "AfroPOS transformed how we run our restaurant. Orders are faster, inventory is always accurate, and our revenue grew 40% in 3 months." },
  { name: "Kwame Asante", role: "Manager, Fresh Foods Accra", rating: 5, text: "The best POS system I've used in 10 years. The dark mode and mobile support make it perfect for our fast-paced environment." },
  { name: "Fatima Diallo", role: "Owner, Boutique Dakar", rating: 5, text: "From order to payment in 30 seconds. Our customers love the smooth experience and our team loves how easy it is to learn." },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "₦15,000",
    period: "/month",
    desc: "Perfect for small businesses and solo entrepreneurs",
    features: ["1 POS Terminal", "500 Products", "Basic Reports", "Email Support", "Receipt Printing"],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Business",
    price: "₦35,000",
    period: "/month",
    desc: "The most popular plan for growing businesses",
    features: ["3 POS Terminals", "Unlimited Products", "Advanced Analytics", "Priority Support", "Multi-location", "Staff Management", "Custom Receipts"],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large chains and franchise operations",
    features: ["Unlimited Terminals", "Unlimited Products", "Custom Reports", "Dedicated Support", "API Access", "White Labeling", "SLA Guarantee"],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-border-light dark:border-border-dark bg-white/80 dark:bg-bg-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 bg-brand-orange rounded-xl flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold font-heading text-lg text-text-primary dark:text-white">AfroPOS</span>
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
              {["Features", "Pricing", "About", "Blog"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-text-primary dark:hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost" size="sm">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button size="sm" className="bg-brand-orange hover:bg-brand-orange/90 text-white">
                  Get Started <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Background blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-orange/5 rounded-full blur-3xl -z-10" />
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-brand-orange/10 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <Zap className="h-3.5 w-3.5" />
            <span>The #1 POS System for African Businesses</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-heading text-text-primary dark:text-white leading-tight max-w-4xl mx-auto">
            Sell smarter, grow{" "}
            <span className="text-brand-orange">faster</span>
          </h1>
          <p className="text-lg sm:text-xl text-text-secondary mt-6 max-w-2xl mx-auto leading-relaxed">
            AfroPOS is the modern, lightning-fast point of sale system built for restaurants, retail shops, and hospitality businesses across Africa.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link href="/register">
              <Button size="xl" className="bg-brand-orange hover:bg-brand-orange/90 text-white shadow-orange-glow">
                Start Free 14-Day Trial
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="xl" variant="outline">
                View Live Demo
              </Button>
            </Link>
          </div>

          <p className="text-sm text-text-secondary mt-4">No credit card required · Setup in 5 minutes</p>

          {/* Dashboard preview */}
          <div className="mt-16 relative max-w-5xl mx-auto">
            <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-modal border border-border-light dark:border-border-dark overflow-hidden p-4">
              {/* Fake browser chrome */}
              <div className="flex items-center gap-1.5 mb-4">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
                <div className="flex-1 h-6 ml-4 bg-gray-100 dark:bg-gray-800 rounded-lg" />
              </div>
              {/* Dashboard mockup */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                {[
                  { label: "Revenue", value: "₦2.8M", change: "+12%" },
                  { label: "Orders", value: "1,243", change: "+8%" },
                  { label: "Customers", value: "384", change: "+15%" },
                  { label: "Avg Order", value: "₦2,290", change: "+4%" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-left">
                    <p className="text-xs text-text-secondary">{stat.label}</p>
                    <p className="text-lg font-bold font-heading text-text-primary dark:text-white mt-0.5">{stat.value}</p>
                    <p className="text-xs text-success mt-1 flex items-center gap-0.5"><TrendingUp className="h-3 w-3" />{stat.change}</p>
                  </div>
                ))}
              </div>
              <div className="h-40 bg-gradient-to-r from-brand-orange/20 to-brand-orange/5 rounded-2xl flex items-end justify-center pb-4">
                <div className="flex items-end gap-2 h-28">
                  {[40, 55, 45, 70, 65, 80, 75, 90, 85, 95, 88, 100].map((h, i) => (
                    <div
                      key={i}
                      className="w-4 bg-brand-orange rounded-t-lg opacity-70 hover:opacity-100 transition-opacity"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 inset-x-8 h-8 bg-gradient-to-b from-transparent to-bg-light dark:to-bg-dark" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-sm font-medium px-4 py-1.5 rounded-full mb-4">
              <Zap className="h-3.5 w-3.5" />Everything you need
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-text-primary dark:text-white">
              Built for the way you work
            </h2>
            <p className="text-text-secondary mt-4 max-w-2xl mx-auto">
              Every feature is designed to help you sell faster, serve better, and grow smarter.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="group p-6 bg-bg-light dark:bg-bg-dark rounded-2xl border border-border-light dark:border-border-dark hover:border-brand-orange/30 hover:shadow-soft transition-all cursor-pointer"
              >
                <div className="p-3 bg-brand-orange/10 rounded-xl w-fit mb-4 group-hover:bg-brand-orange/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-brand-orange" />
                </div>
                <h3 className="text-lg font-semibold font-heading text-text-primary dark:text-white mb-2">{feature.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-brand-orange/10 text-brand-orange text-sm font-medium px-4 py-1.5 rounded-full mb-6">
                <Shield className="h-3.5 w-3.5" />Why businesses trust AfroPOS
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-text-primary dark:text-white leading-tight">
                Everything in one powerful platform
              </h2>
              <div className="mt-8 space-y-5">
                {[
                  { icon: Zap, title: "Lightning fast checkout", desc: "Complete an order in under 10 seconds with our optimized POS interface" },
                  { icon: Smartphone, title: "Works on any device", desc: "Desktop, tablet, or mobile — your POS is always available" },
                  { icon: Globe, title: "Offline mode", desc: "Keep selling even when the internet goes down" },
                  { icon: Clock, title: "24/7 support", desc: "Our team is always available to help you succeed" },
                ].map((benefit, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="p-2 bg-brand-orange/10 rounded-xl shrink-0">
                      <benefit.icon className="h-5 w-5 text-brand-orange" />
                    </div>
                    <div>
                      <p className="font-semibold text-text-primary dark:text-white">{benefit.title}</p>
                      <p className="text-sm text-text-secondary mt-0.5">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-brand-navy rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl" />
              <div className="relative space-y-5">
                {[
                  { value: "10,000+", label: "Businesses powered" },
                  { value: "₦50B+", label: "Revenue processed" },
                  { value: "2M+", label: "Orders completed" },
                  { value: "99.9%", label: "Uptime guarantee" },
                ].map((stat, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl">
                    <p className="text-slate-400 text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold font-heading text-white">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white dark:bg-surface-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-text-primary dark:text-white">
              Loved by businesses across Africa
            </h2>
            <p className="text-text-secondary mt-4">Join thousands of business owners who chose AfroPOS</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="p-6 bg-bg-light dark:bg-bg-dark rounded-2xl border border-border-light dark:border-border-dark">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-text-secondary text-sm leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border-light dark:border-border-dark">
                  <div className="h-9 w-9 bg-brand-orange/10 rounded-full flex items-center justify-center text-brand-orange font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary dark:text-white text-sm">{t.name}</p>
                    <p className="text-xs text-text-secondary">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-text-primary dark:text-white">
              Simple, transparent pricing
            </h2>
            <p className="text-text-secondary mt-4">No hidden fees. Cancel anytime.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative p-8 rounded-3xl border transition-all ${
                  plan.popular
                    ? "bg-brand-navy border-brand-orange shadow-orange-glow scale-105"
                    : "bg-white dark:bg-surface-dark border-border-light dark:border-border-dark hover:border-brand-orange/30 hover:shadow-soft"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-orange text-white text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <p className={`text-sm font-medium mb-1 ${plan.popular ? "text-slate-400" : "text-text-secondary"}`}>{plan.name}</p>
                  <div className="flex items-end gap-1">
                    <span className={`text-4xl font-bold font-heading ${plan.popular ? "text-white" : "text-text-primary dark:text-white"}`}>{plan.price}</span>
                    <span className={`text-sm mb-1 ${plan.popular ? "text-slate-400" : "text-text-secondary"}`}>{plan.period}</span>
                  </div>
                  <p className={`text-sm mt-2 ${plan.popular ? "text-slate-400" : "text-text-secondary"}`}>{plan.desc}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className={`h-4 w-4 shrink-0 ${plan.popular ? "text-brand-orange" : "text-success"}`} />
                      <span className={`text-sm ${plan.popular ? "text-slate-300" : "text-text-secondary"}`}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/register">
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-brand-orange hover:bg-brand-orange/90 text-white"
                        : "border border-border-light dark:border-border-dark bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 text-text-primary dark:text-white"
                    }`}
                  >
                    {plan.cta} <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white leading-tight">
            Ready to transform <br />your business?
          </h2>
          <p className="text-slate-400 mt-6 text-lg">
            Join 10,000+ businesses already using AfroPOS. Start your free trial today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link href="/register">
              <Button size="xl" className="bg-brand-orange hover:bg-brand-orange/90 text-white shadow-orange-glow">
                Start Free Trial <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="xl" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                View Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-white dark:bg-surface-dark border-t border-border-light dark:border-border-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-9 w-9 bg-brand-orange rounded-xl flex items-center justify-center">
                  <ShoppingBag className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold font-heading text-lg text-text-primary dark:text-white">AfroPOS</span>
              </div>
              <p className="text-sm text-text-secondary">The modern POS system built for Africa&apos;s growing businesses.</p>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "Demo", "Changelog"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
              { title: "Legal", links: ["Privacy", "Terms", "Cookie Policy", "Security"] },
            ].map((col) => (
              <div key={col.title}>
                <p className="font-semibold text-text-primary dark:text-white mb-4">{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-text-secondary hover:text-text-primary dark:hover:text-white transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border-light dark:border-border-dark pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-text-secondary">© 2025 AfroPOS. All rights reserved.</p>
            <p className="text-sm text-text-secondary">Made with ❤️ for Africa</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
