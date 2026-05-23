import { ShoppingBag, TrendingUp, Users, Package } from "lucide-react";
import { type ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left — form */}
      <div className="flex items-center justify-center p-6 lg:p-12 bg-bg-light dark:bg-bg-dark">
        {children}
      </div>

      {/* Right — brand panel */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-brand-navy relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-brand-orange/5 rounded-full blur-2xl" />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="h-11 w-11 bg-brand-orange rounded-xl flex items-center justify-center">
            <ShoppingBag className="h-6 w-6 text-white" />
          </div>
          <span className="font-bold font-heading text-2xl text-white">AfroPOS</span>
        </div>

        {/* Main content */}
        <div className="relative space-y-6">
          <div>
            <h2 className="text-4xl font-bold font-heading text-white leading-tight">
              Run your business
              <br />
              <span className="text-brand-orange">smarter & faster</span>
            </h2>
            <p className="mt-4 text-slate-400 text-lg">
              The modern POS system built for restaurants, retail, and hospitality businesses across Africa.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: TrendingUp, label: "Revenue Growth", value: "+32%" },
              { icon: Users, label: "Happy Customers", value: "10K+" },
              { icon: Package, label: "Products Tracked", value: "50K+" },
            ].map((stat) => (
              <div key={stat.label} className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <stat.icon className="h-5 w-5 text-brand-orange mb-2" />
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom testimonial */}
        <div className="relative p-5 bg-white/5 border border-white/10 rounded-2xl">
          <p className="text-slate-300 text-sm italic">
            &ldquo;AfroPOS transformed how we manage our restaurant. Orders are faster, inventory is always accurate, and our revenue grew 40% in 3 months.&rdquo;
          </p>
          <div className="flex items-center gap-3 mt-3">
            <div className="h-9 w-9 bg-brand-orange/20 rounded-full flex items-center justify-center text-brand-orange font-bold text-sm">
              A
            </div>
            <div>
              <p className="text-sm font-medium text-white">Adaeze Okonkwo</p>
              <p className="text-xs text-slate-400">Owner, Mama&apos;s Kitchen Lagos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
