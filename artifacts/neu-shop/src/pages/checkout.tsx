import React, { useState, useSyncExternalStore } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { CheckCircle2, ChevronRight, CreditCard, Smartphone, Banknote, ShieldCheck, Lock, Truck } from "lucide-react";
import { clearDemoCart, getDemoCart, subscribeDemoStore } from "@/lib/demo-store";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(10, "Enter a valid 10-digit phone number"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  pincode: z.string().min(6, "Enter a valid 6-digit pincode"),
});

type FormData = z.infer<typeof schema>;

const PAYMENT_METHODS = [
  { id: "card", label: "Credit / Debit Card", icon: <CreditCard className="w-5 h-5" /> },
  { id: "upi", label: "UPI / Google Pay", icon: <Smartphone className="w-5 h-5" /> },
  { id: "cod", label: "Cash on Delivery", icon: <Banknote className="w-5 h-5" /> },
];

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPlacing, setIsPlacing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [activeStep, setActiveStep] = useState<1 | 2>(1);
  const safeCart = useSyncExternalStore(subscribeDemoStore, getDemoCart, getDemoCart);
  const cartItems = safeCart.items;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", address: "", city: "", pincode: "" },
  });

  const onSubmit = (_values: FormData) => {
    setIsPlacing(true);
    window.setTimeout(() => {
      clearDemoCart();
      setIsPlacing(false);
      setIsSuccess(true);
    }, 650);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <CheckCircle2 className="w-14 h-14 text-green-500" />
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#282C3F] mb-3">Order Confirmed! 🎉</h1>
        <p className="text-[#696B79] max-w-md mb-2 text-base">
          Thank you for shopping with Trend Wave! Your order has been placed successfully.
        </p>
        <p className="text-[#696B79] text-sm mb-8">
          Estimated delivery: <span className="font-bold text-[#282C3F]">2–4 business days</span>
        </p>
        <div className="w-full max-w-lg bg-white border rounded-sm p-4 mb-6 text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FFF0F3] text-[#FF3F6C] flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-[#282C3F] uppercase text-sm">Tracking Started</div>
              <div className="text-xs text-[#696B79]">Order ID TW-2026-0701 is ready to track.</div>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/orders/track" className="bg-[#282C3F] text-white font-extrabold px-8 py-3.5 rounded text-sm hover:bg-black transition-colors">
            TRACK ORDER
          </Link>
          <Link href="/" className="bg-[#FF3F6C] text-white font-extrabold px-8 py-3.5 rounded text-sm hover:bg-[#e83560] transition-colors">
            CONTINUE SHOPPING
          </Link>
          <Link href="/products" className="border border-[#282C3F] text-[#282C3F] font-extrabold px-8 py-3.5 rounded text-sm hover:bg-gray-50 transition-colors">
            BROWSE MORE
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    setLocation("/cart");
    return null;
  }

  const originalTotal = safeCart.subtotal * 1.5;
  const saved = originalTotal - safeCart.subtotal;

  return (
    <div className="bg-[#F5F5F6] min-h-[100dvh] pb-10">
      {/* Breadcrumb */}
      <div className="hidden md:flex items-center gap-1 bg-white border-b px-10 py-3 max-w-screen-2xl mx-auto text-xs text-[#696B79]">
        <Link href="/" className="hover:text-[#FF3F6C]">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/cart" className="hover:text-[#FF3F6C]">Bag</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="font-semibold text-[#282C3F]">Checkout</span>
      </div>

      {/* Step progress */}
      <div className="bg-white border-b">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-4">
          <div className="flex items-center gap-0 max-w-md">
            {[
              { n: 1, label: "Delivery Address" },
              { n: 2, label: "Payment" },
            ].map((step, i) => (
              <React.Fragment key={step.n}>
                <button
                  onClick={() => setActiveStep(step.n as 1 | 2)}
                  className={`flex items-center gap-2 transition-colors ${activeStep >= step.n ? "text-[#FF3F6C]" : "text-[#696B79]"}`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold border-2 transition-colors ${activeStep >= step.n ? "bg-[#FF3F6C] border-[#FF3F6C] text-white" : "border-gray-300 text-gray-400"}`}>
                    {step.n}
                  </div>
                  <span className="text-sm font-bold hidden sm:block">{step.label}</span>
                </button>
                {i < 1 && <div className="flex-1 h-0.5 mx-3 bg-gray-200"><div className={`h-full bg-[#FF3F6C] transition-all ${activeStep > step.n ? "w-full" : "w-0"}`} /></div>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-6">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">

          {/* Left: Form */}
          <div className="flex-1 min-w-0 space-y-4">
            {/* Step 1: Delivery */}
            <div className={`bg-white rounded-sm border ${activeStep === 1 ? "border-[#FF3F6C]" : "border-gray-200"} overflow-hidden`}>
              <div
                className="flex items-center justify-between px-5 py-4 cursor-pointer"
                onClick={() => setActiveStep(1)}
              >
                <h2 className="font-extrabold text-sm uppercase tracking-wide text-[#282C3F] flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#FF3F6C] text-white rounded-full flex items-center justify-center text-xs font-extrabold">1</span>
                  Delivery Address
                </h2>
                {activeStep !== 1 && <span className="text-xs text-[#FF3F6C] font-bold">CHANGE</span>}
              </div>

              {activeStep === 1 && (
                <div className="px-5 pb-6 border-t border-gray-100">
                  <Form {...form}>
                    <form className="space-y-4 pt-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField control={form.control} name="name" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold uppercase tracking-wide text-[#696B79]">Full Name</FormLabel>
                            <FormControl><Input placeholder="Rahul Sharma" {...field} className="rounded-sm bg-[#F5F5F6] border-gray-200 focus:border-[#282C3F] focus:bg-white" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="phone" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold uppercase tracking-wide text-[#696B79]">Phone Number</FormLabel>
                            <FormControl><Input placeholder="+91 9876543210" {...field} className="rounded-sm bg-[#F5F5F6] border-gray-200 focus:border-[#282C3F] focus:bg-white" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="email" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold uppercase tracking-wide text-[#696B79]">Email Address</FormLabel>
                            <FormControl><Input type="email" placeholder="rahul@example.com" {...field} className="rounded-sm bg-[#F5F5F6] border-gray-200 focus:border-[#282C3F] focus:bg-white" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="pincode" render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs font-bold uppercase tracking-wide text-[#696B79]">Pincode</FormLabel>
                            <FormControl><Input placeholder="400001" {...field} className="rounded-sm bg-[#F5F5F6] border-gray-200 focus:border-[#282C3F] focus:bg-white" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </div>
                      <FormField control={form.control} name="address" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold uppercase tracking-wide text-[#696B79]">Street Address</FormLabel>
                          <FormControl><Input placeholder="House No., Building, Street Name" {...field} className="rounded-sm bg-[#F5F5F6] border-gray-200 focus:border-[#282C3F] focus:bg-white" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="city" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold uppercase tracking-wide text-[#696B79]">City</FormLabel>
                          <FormControl><Input placeholder="Mumbai" {...field} className="rounded-sm bg-[#F5F5F6] border-gray-200 focus:border-[#282C3F] focus:bg-white" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <button
                        type="button"
                        onClick={async () => {
                          const ok = await form.trigger(["name", "phone", "email", "pincode", "address", "city"]);
                          if (ok) setActiveStep(2);
                        }}
                        className="w-full bg-[#FF3F6C] text-white font-extrabold py-3.5 rounded text-sm uppercase tracking-widest hover:bg-[#e83560] transition-colors mt-2"
                      >
                        CONTINUE TO PAYMENT
                      </button>
                    </form>
                  </Form>
                </div>
              )}
            </div>

            {/* Step 2: Payment */}
            <div className={`bg-white rounded-sm border ${activeStep === 2 ? "border-[#FF3F6C]" : "border-gray-200 opacity-60"} overflow-hidden`}>
              <div className="flex items-center justify-between px-5 py-4">
                <h2 className="font-extrabold text-sm uppercase tracking-wide text-[#282C3F] flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#FF3F6C] text-white rounded-full flex items-center justify-center text-xs font-extrabold">2</span>
                  Payment Method
                </h2>
              </div>

              {activeStep === 2 && (
                <div className="px-5 pb-6 border-t border-gray-100 space-y-3 pt-4">
                  {PAYMENT_METHODS.map((pm) => (
                    <label
                      key={pm.id}
                      className={`flex items-center gap-3 p-3.5 border rounded-sm cursor-pointer transition-colors ${paymentMethod === pm.id ? "border-[#FF3F6C] bg-[#FFF0F3]" : "border-gray-200 hover:border-gray-300"}`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={pm.id}
                        checked={paymentMethod === pm.id}
                        onChange={() => setPaymentMethod(pm.id)}
                        className="accent-[#FF3F6C]"
                      />
                      <span className={paymentMethod === pm.id ? "text-[#FF3F6C]" : "text-[#282C3F]"}>{pm.icon}</span>
                      <span className="font-bold text-sm text-[#282C3F]">{pm.label}</span>
                    </label>
                  ))}

                  {paymentMethod === "card" && (
                    <div className="border border-gray-200 rounded-sm p-4 space-y-3 mt-2">
                      <Input placeholder="Card Number (1234 5678 9012 3456)" className="rounded-sm" />
                      <div className="grid grid-cols-2 gap-3">
                        <Input placeholder="MM/YY" className="rounded-sm" />
                        <Input placeholder="CVV" className="rounded-sm" />
                      </div>
                    </div>
                  )}
                  {paymentMethod === "upi" && (
                    <div className="border border-gray-200 rounded-sm p-4 mt-2">
                      <Input placeholder="Enter UPI ID (e.g. rahul@ybl)" className="rounded-sm" />
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs text-[#696B79] mt-2">
                    <Lock className="w-3.5 h-3.5 text-[#03A685]" />
                    <span>Your payment info is encrypted and 100% secure.</span>
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                      <button
                        type="submit"
                        disabled={isPlacing}
                        className="w-full bg-[#FF3F6C] text-white font-extrabold py-4 rounded text-sm uppercase tracking-widest hover:bg-[#e83560] transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                      >
                        {isPlacing ? "Placing Order..." : `PAY ₹${Math.round(safeCart.total).toLocaleString()}`}
                      </button>
                    </form>
                  </Form>
                </div>
              )}
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:w-96 shrink-0">
            <div className="bg-white rounded-sm border p-5 sticky top-[120px]">
              <h3 className="font-extrabold text-xs uppercase tracking-widest text-[#696B79] mb-4 pb-3 border-b">
                ORDER SUMMARY ({safeCart.itemCount} items)
              </h3>

              <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-14 h-18 rounded-sm overflow-hidden bg-[#F5F5F6] shrink-0 border">
                      <img
                        src={item.imageUrl}
                        alt={item.productName}
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=160&q=80&auto=format&fit=crop";
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm text-[#282C3F] truncate">{item.productName}</div>
                      <div className="text-xs text-[#696B79]">Qty: {item.quantity}</div>
                      <div className="font-extrabold text-sm text-[#282C3F]">₹{item.price.toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2.5 text-sm mb-4">
                <div className="flex justify-between text-[#282C3F]">
                  <span>Total MRP</span>
                  <span>₹{Math.round(originalTotal).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#282C3F]">
                  <span>Discount</span>
                  <span className="text-[#03A685] font-bold">−₹{Math.round(saved).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#282C3F]">
                  <span>Delivery</span>
                  <span className="text-[#03A685] font-bold">FREE</span>
                </div>
              </div>

              <div className="border-t pt-4 flex justify-between items-center font-extrabold text-base text-[#282C3F]">
                <span>Total Amount</span>
                <span>₹{Math.round(safeCart.total).toLocaleString()}</span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-[#696B79] bg-[#F5F5F6] rounded-sm p-3">
                <ShieldCheck className="w-4 h-4 text-[#03A685] shrink-0" />
                Safe & Secure Payments · 100% Authentic Products · Easy Returns
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
