import React, { useState, useSyncExternalStore } from "react";
import { Link, useLocation } from "wouter";
import {
  Bell,
  ChevronRight,
  CreditCard,
  Gift,
  Headphones,
  Heart,
  Lock,
  LogOut,
  Mail,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import {
  demoCredentials,
  getDemoCart,
  getDemoWishlistProducts,
  getDemoUser,
  setDemoUser,
  subscribeDemoStore,
} from "@/lib/demo-store";
import { BrandLogo } from "@/components/brand-logo";
import { useToast } from "@/hooks/use-toast";

const COLLAGE = [
  "photo-1483985988355-763728e1935b",
  "photo-1549298916-b41d501d3772",
  "photo-1556228720-195a672e8a03",
  "photo-1498049794561-7780e7231661",
  "photo-1555041469-a586c61ea9bc",
  "photo-1526401281623-18a4ce85d95d",
];
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80&auto=format&fit=crop";

export default function AuthPage({ mode = "login" }: { mode?: "login" | "signup" }) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const user = useSyncExternalStore(subscribeDemoStore, getDemoUser, () => null);
  const cart = useSyncExternalStore(subscribeDemoStore, getDemoCart, getDemoCart);
  const wishlist = useSyncExternalStore(subscribeDemoStore, getDemoWishlistProducts, () => []);
  const isSignup = mode === "signup";
  const [name, setName] = useState("Demo User");
  const [email, setEmail] = useState(demoCredentials.email);
  const [password, setPassword] = useState(demoCredentials.password);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSignup && (email !== demoCredentials.email || password !== demoCredentials.password)) {
      toast({ title: "Use demo credentials", description: `${demoCredentials.email} / ${demoCredentials.password}` });
      return;
    }

    setDemoUser({ name: name || "Demo User", email });
    toast({ title: isSignup ? "Demo account created" : "Logged in", description: "Welcome to Trend Wave." });
    setLocation("/");
  };

  if (user) {
    const quickCards = [
      { href: "/cart", label: "Orders", value: cart.itemCount ? `${cart.itemCount} in bag` : "No active order", icon: <PackageCheck className="w-5 h-5" /> },
      { href: "/wishlist", label: "Wishlist", value: `${wishlist.length} saved`, icon: <Heart className="w-5 h-5" /> },
      { href: "/products", label: "Coupons", value: "3 offers", icon: <Gift className="w-5 h-5" /> },
    ];
    const menu = [
      { label: "My Orders", sub: "Track, cancel, return and exchange", icon: <PackageCheck className="w-5 h-5" />, href: "/orders/track" },
      { label: "Saved Addresses", sub: "Home, work and delivery locations", icon: <MapPin className="w-5 h-5" />, href: "/profile" },
      { label: "Payment Methods", sub: "UPI, cards and wallet settings", icon: <CreditCard className="w-5 h-5" />, href: "/profile" },
      { label: "Trend Rewards", sub: "Coupons, gift cards and member benefits", icon: <Gift className="w-5 h-5" />, href: "/products" },
      { label: "Notifications", sub: "Price drops and order updates", icon: <Bell className="w-5 h-5" />, href: "/profile" },
      { label: "Help Center", sub: "Support, returns and payment help", icon: <Headphones className="w-5 h-5" />, href: "/profile" },
    ];

    return (
      <div className="min-h-[100dvh] bg-[#F5F5F6]">
        <div className="bg-[#080808] text-white">
          <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-6 md:py-10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#FF3F6C] flex items-center justify-center ring-4 ring-white/10">
                <User className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF3F6C]">Trend Wave Account</p>
                <h1 className="text-2xl md:text-4xl font-black uppercase leading-tight truncate">{user.name}</h1>
                <p className="text-sm text-white/60 truncate">{user.email} · Mumbai 400001</p>
              </div>
              <button
                onClick={() => setDemoUser(null)}
                className="ml-auto hidden md:flex items-center gap-2 border border-white/20 px-4 py-2 rounded-sm text-xs font-extrabold uppercase hover:bg-white hover:text-[#282C3F] transition-colors"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-5 md:py-8">
          <div className="grid grid-cols-3 gap-2 md:gap-4 -mt-10 md:-mt-14 mb-5 md:mb-8">
            {quickCards.map((card) => (
              <Link key={card.label} href={card.href} className="bg-white border shadow-sm p-3 md:p-5 rounded-sm">
                <div className="w-9 h-9 md:w-11 md:h-11 bg-[#FFF0F3] text-[#FF3F6C] rounded-sm flex items-center justify-center mb-2">
                  {card.icon}
                </div>
                <div className="font-extrabold text-xs md:text-base text-[#282C3F] uppercase">{card.label}</div>
                <div className="text-[11px] md:text-sm text-[#696B79] mt-0.5">{card.value}</div>
              </Link>
            ))}
          </div>

          <div className="grid lg:grid-cols-[1fr_360px] gap-5 md:gap-8">
            <div className="space-y-4">
              <div className="bg-white border rounded-sm overflow-hidden">
                <div className="px-4 md:px-5 py-4 border-b">
                  <h2 className="font-extrabold text-[#282C3F] uppercase">Account <span className="text-[#FF3F6C]">Services</span></h2>
                </div>
                <div className="divide-y">
                  {menu.map((item) => (
                    <Link key={item.label} href={item.href} className="flex items-center gap-3 px-4 md:px-5 py-4 hover:bg-[#FFF8FA] transition-colors">
                      <div className="w-10 h-10 bg-[#F5F5F6] text-[#282C3F] rounded-sm flex items-center justify-center shrink-0">{item.icon}</div>
                      <div className="min-w-0">
                        <div className="font-extrabold text-sm text-[#282C3F]">{item.label}</div>
                        <div className="text-xs text-[#696B79] truncate">{item.sub}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#696B79] ml-auto shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="bg-white border rounded-sm p-4 md:p-5">
                <h2 className="font-extrabold text-[#282C3F] uppercase mb-4">Recent <span className="text-[#FF3F6C]">Activity</span></h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    { title: "Return window active", sub: "30-day easy return on all demo orders" },
                    { title: "Price drop alerts", sub: "Wishlist products will show offer alerts here" },
                  ].map((item) => (
                    <div key={item.title} className="border border-gray-100 bg-[#F9F9FA] p-4 rounded-sm">
                      <div className="font-bold text-sm text-[#282C3F]">{item.title}</div>
                      <div className="text-xs text-[#696B79] mt-1">{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="bg-gradient-to-br from-[#282C3F] to-[#11131D] text-white p-5 rounded-sm overflow-hidden relative">
                <div className="absolute -right-10 -top-10 w-28 h-28 rounded-full bg-[#FF3F6C]/30" />
                <div className="relative">
                  <div className="flex items-center gap-2 text-[#FF3F6C] font-extrabold text-xs uppercase tracking-widest mb-3">
                    <ShieldCheck className="w-4 h-4" /> TrendPass Silver
                  </div>
                  <div className="text-3xl font-black">₹{Math.round(cart.total).toLocaleString()}</div>
                  <p className="text-white/60 text-sm mt-1">Current bag value</p>
                  <Link href="/products" className="mt-5 inline-flex bg-white text-[#282C3F] px-4 py-2 rounded-sm text-xs font-extrabold uppercase">
                    Earn Rewards
                  </Link>
                </div>
              </div>

              <div className="bg-white border rounded-sm p-5">
                <h3 className="font-extrabold text-[#282C3F] uppercase mb-3">Demo <span className="text-[#FF3F6C]">Credentials</span></h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between gap-3"><span className="text-[#696B79]">Email</span><span className="font-bold text-[#282C3F]">{demoCredentials.email}</span></div>
                  <div className="flex justify-between gap-3"><span className="text-[#696B79]">Password</span><span className="font-bold text-[#282C3F]">{demoCredentials.password}</span></div>
                </div>
              </div>

              <button
                onClick={() => setDemoUser(null)}
                className="md:hidden w-full border border-[#282C3F] bg-white text-[#282C3F] py-3 rounded-sm font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> LOGOUT
              </button>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100dvh-120px)] bg-[#080808] grid lg:grid-cols-[1.1fr_0.9fr]">
      <div className="relative overflow-hidden min-h-[360px] lg:min-h-0">
        <div className="absolute inset-0 grid grid-cols-3 gap-2 p-3 opacity-80">
          {COLLAGE.map((id, index) => (
            <div key={id} className={`overflow-hidden ${index % 2 === 0 ? "row-span-2" : ""}`}>
              <img
                src={`https://images.unsplash.com/${id}?w=600&q=80&auto=format&fit=crop`}
                alt=""
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-[#FF3F6C]/30" />
        <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12 text-white">
          <div className="inline-flex items-center gap-2 text-[#FF3F6C] font-extrabold text-xs uppercase tracking-[0.25em] mb-3">
            <Sparkles className="w-4 h-4" /> Demo Access
          </div>
          <div className="inline-flex bg-white/95 px-4 py-3 shadow-2xl">
            <BrandLogo size="hero" />
          </div>
          <p className="max-w-md text-white/70 mt-3 text-sm md:text-base">
            Sign in to try wishlist, bag, checkout and account flows with ready demo data.
          </p>
        </div>
      </div>

      <div className="bg-white flex items-center justify-center px-5 py-10">
        <form onSubmit={submit} className="w-full max-w-md">
          <h2 className="text-3xl font-extrabold text-[#282C3F] uppercase">
            {isSignup ? "Create" : "Login"} <span className="text-[#FF3F6C]">Account</span>
          </h2>
          <p className="text-sm text-[#696B79] mt-1 mb-6">
            Demo: {demoCredentials.email} / {demoCredentials.password}
          </p>

          {isSignup && (
            <label className="block mb-4">
              <span className="text-xs font-bold uppercase text-[#696B79]">Name</span>
              <div className="mt-1 flex items-center gap-2 border bg-[#F5F5F6] px-3 py-3">
                <User className="w-4 h-4 text-[#696B79]" />
                <input value={name} onChange={(e) => setName(e.target.value)} className="bg-transparent outline-none flex-1 text-sm" />
              </div>
            </label>
          )}

          <label className="block mb-4">
            <span className="text-xs font-bold uppercase text-[#696B79]">Email</span>
            <div className="mt-1 flex items-center gap-2 border bg-[#F5F5F6] px-3 py-3">
              <Mail className="w-4 h-4 text-[#696B79]" />
              <input value={email} onChange={(e) => setEmail(e.target.value)} className="bg-transparent outline-none flex-1 text-sm" />
            </div>
          </label>

          <label className="block mb-6">
            <span className="text-xs font-bold uppercase text-[#696B79]">Password</span>
            <div className="mt-1 flex items-center gap-2 border bg-[#F5F5F6] px-3 py-3">
              <Lock className="w-4 h-4 text-[#696B79]" />
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="bg-transparent outline-none flex-1 text-sm" />
            </div>
          </label>

          <button className="w-full bg-[#FF3F6C] text-white font-extrabold py-4 rounded-sm text-sm uppercase tracking-widest">
            {isSignup ? "SIGN UP" : "LOGIN"}
          </button>
          <p className="text-center text-sm text-[#696B79] mt-5">
            {isSignup ? "Already have an account?" : "New here?"}{" "}
            <Link href={isSignup ? "/login" : "/signup"} className="text-[#FF3F6C] font-bold">
              {isSignup ? "Login" : "Create account"}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
