"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ShoppingBag, ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgotPasswordSchema, type ForgotPasswordForm } from "@/lib/validations/auth.schemas";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordForm) => {
    await new Promise((r) => setTimeout(r, 1000));
    setEmail(data.email);
    setSent(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-modal border border-border-light dark:border-border-dark p-8">
        <div className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="h-9 w-9 bg-brand-orange rounded-xl flex items-center justify-center">
            <ShoppingBag className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold font-heading text-xl text-text-primary dark:text-white">AfroPOS</span>
        </div>

        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="mb-8">
                <h1 className="text-2xl font-bold font-heading text-text-primary dark:text-white">Reset your password</h1>
                <p className="text-text-secondary mt-1">Enter your email to receive a reset link</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary" />
                    <Input id="email" type="email" placeholder="your@email.com" {...register("email")} className="pl-9" />
                  </div>
                  {errors.email && <p className="text-xs text-danger">{errors.email.message}</p>}
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full bg-brand-orange hover:bg-brand-orange/90 text-white h-11">
                  {isSubmitting ? "Sending..." : "Send Reset Link"}
                  {!isSubmitting && <ArrowRight className="h-4 w-4" />}
                </Button>
              </form>

              <Link href="/login" className="flex items-center justify-center gap-1.5 text-sm text-text-secondary hover:text-text-primary mt-6 transition-colors">
                <ArrowLeft className="h-4 w-4" />Back to sign in
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
            >
              <div className="h-16 w-16 bg-success/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-8 w-8 text-success" />
              </div>
              <h2 className="text-xl font-bold font-heading text-text-primary dark:text-white">Check your email</h2>
              <p className="text-text-secondary mt-2 text-sm">
                We&apos;ve sent a password reset link to <br />
                <span className="font-medium text-text-primary dark:text-white">{email}</span>
              </p>
              <p className="text-xs text-text-secondary mt-4">Didn&apos;t receive it? Check your spam folder or</p>
              <button onClick={() => setSent(false)} className="text-brand-orange text-sm font-medium hover:underline mt-1">
                Try another email
              </button>
              <div className="mt-6">
                <Link href="/login">
                  <Button variant="outline" className="w-full">
                    <ArrowLeft className="h-4 w-4" />Back to sign in
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
