import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, Search, User, Heart, Bell, Mic, Camera, ChevronDown, Menu, X } from "lucide-react";
import { useGetCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { getSessionId } from "@/lib/session";

const CATEGORY_NAV = [
  { label: "Men", href: "/products" },
  { label: "Women", href: "/products" },
  { label: "Kids", href: "/products" },
  { label: "Home & Living", href: "/products?categoryId=3" },
  { label: "Beauty", href: "/products?categoryId=4" },
  { label: "Electronics", href: "/products?categoryId=1" },
  { label: "Sports", href: "/products?categoryId=5" },
  { label: "Mobiles", href: "/products?categoryId=8" },
  { label: "Footwear", href: "/products?categoryId=7" },
  { label: "Studio", href: "/products" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const sessionId = getSessionId();

  const { data: cart } = useGetCart(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetCartQueryKey({ sessionId }) } }
  );

  const itemCount = cart?.itemCount || 0;

  const handleSearch = (val: string) => {
    if (val.trim()) setLocation(`/products?search=${encodeURIComponent(val.trim())}`);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#F5F5F6]">

      {/* HEADER */}
      <header className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">

        {/* Row 1: Logo + Search + Icons */}
        <div className="max-w-screen-2xl mx-auto px-4 lg:px-10 h-16 flex items-center gap-4">

          {/* Logo */}
          <Link href="/" className="shrink-0 flex items-center gap-2">
            <div className="font-extrabold text-2xl text-[#FF3F6C] flex items-center justify-center w-10 h-10 border-[3px] border-[#FF3F6C] rounded-sm">
              M
            </div>
            <span className="hidden xl:block font-extrabold text-base text-[#282C3F] tracking-wide">NeuShop</span>
          </Link>

          {/* Search — desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-4 lg:mx-10 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#696B79]" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleSearch(searchValue); }}
              placeholder="Search for brands, products and more"
              className="w-full h-11 pl-10 pr-4 bg-[#F5F5F6] border border-gray-200 rounded-sm focus:bg-white focus:border-[#282C3F] outline-none text-sm text-[#282C3F] placeholder:text-[#696B79]"
            />
          </div>

          {/* Search — mobile */}
          <div className="flex md:hidden flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#696B79]" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") handleSearch(searchValue); }}
              placeholder="Search products..."
              className="w-full h-9 pl-9 pr-16 rounded-full bg-[#F5F5F6] border border-gray-200 focus:bg-white focus:border-[#282C3F] outline-none text-sm"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-[#696B79]">
              <Mic className="w-4 h-4" />
              <Camera className="w-4 h-4" />
            </div>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-2 md:gap-6 shrink-0">
            <Link href="/products" className="hidden md:flex flex-col items-center gap-0.5 cursor-pointer group">
              <User className="w-5 h-5 text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors" />
              <span className="text-[11px] font-semibold text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors">Profile</span>
            </Link>
            <button className="hidden md:flex flex-col items-center gap-0.5 cursor-pointer group">
              <Heart className="w-5 h-5 text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors" />
              <span className="text-[11px] font-semibold text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors">Wishlist</span>
            </button>
            <Link href="/cart" className="flex flex-col items-center gap-0.5 cursor-pointer group relative">
              <div className="relative">
                <ShoppingCart className="w-5 h-5 text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors" />
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#FF3F6C] text-[10px] font-bold text-white flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </div>
              <span className="hidden md:block text-[11px] font-semibold text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors">Bag</span>
            </Link>
            <button
              className="md:hidden p-1 text-[#282C3F]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Row 2: Category Nav — DESKTOP ONLY */}
        <div className="hidden md:block border-t border-gray-100 bg-white">
          <div className="max-w-screen-2xl mx-auto px-4 lg:px-10">
            <nav className="flex items-center overflow-x-auto hide-scrollbar">
              {CATEGORY_NAV.map((cat) => (
                <Link
                  key={cat.label}
                  href={cat.href}
                  className="shrink-0 px-4 lg:px-5 py-3 text-sm font-semibold text-[#282C3F] hover:text-[#FF3F6C] border-b-2 border-transparent hover:border-[#FF3F6C] whitespace-nowrap transition-all"
                >
                  {cat.label}
                </Link>
              ))}
              <div className="ml-auto shrink-0 flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#282C3F] cursor-pointer hover:text-[#FF3F6C]">
                <Bell className="w-4 h-4" />
                <span>Notifications</span>
              </div>
            </nav>
          </div>
        </div>

        {/* Mobile location bar */}
        <div className="md:hidden border-t border-gray-100 px-4 py-1.5 flex items-center gap-1 text-xs">
          <span className="text-[#696B79]">Deliver to</span>
          <span className="font-semibold text-[#282C3F]">MUMBAI - 400001</span>
          <ChevronDown className="w-3 h-3 ml-0.5 text-[#696B79]" />
        </div>
      </header>

      {/* Mobile slide-in menu */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-white w-72 h-full shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-6 py-5 border-b">
              <div className="font-extrabold text-xl text-[#FF3F6C] w-9 h-9 border-[3px] border-[#FF3F6C] rounded-sm flex items-center justify-center">M</div>
              <span className="font-bold text-[#282C3F]">NeuShop</span>
            </div>
            <div className="flex-1 overflow-y-auto py-3 px-3">
              {CATEGORY_NAV.map((cat) => (
                <Link
                  key={cat.label}
                  href={cat.href}
                  className="block px-4 py-3 text-sm font-semibold text-[#282C3F] hover:text-[#FF3F6C] hover:bg-pink-50 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1 pb-[56px] md:pb-0">
        {children}
      </main>

      {/* MOBILE BOTTOM NAV */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex items-center h-[56px] z-50 shadow-[0_-2px_12px_rgba(0,0,0,0.08)]">
        {[
          {
            href: "/", label: "Home",
            icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2}><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
          },
          {
            href: "/products", label: "Shop",
            icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></svg>
          },
          {
            href: "/categories", label: "Categories",
            icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2}><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><circle cx="3" cy="6" r="1" fill="currentColor" /><circle cx="3" cy="12" r="1" fill="currentColor" /><circle cx="3" cy="18" r="1" fill="currentColor" /></svg>
          },
          {
            href: "/cart", label: "Bag",
            icon: (
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#FF3F6C] text-[9px] font-bold text-white flex items-center justify-center">{itemCount}</span>
                )}
              </div>
            )
          },
        ].map(({ href, label, icon }) => {
          const active = location === href || (href !== "/" && location.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`relative flex flex-col items-center justify-center w-full h-full gap-0.5 transition-colors ${active ? "text-[#FF3F6C]" : "text-[#696B79]"}`}
            >
              {active && <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#FF3F6C] rounded-b" />}
              <div className={active ? "scale-110 transition-transform" : ""}>{icon}</div>
              <span className="text-[10px] font-bold leading-none">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* DESKTOP FOOTER */}
      <footer className="hidden md:block bg-white border-t mt-10">
        <div className="max-w-screen-2xl mx-auto px-4 lg:px-10 py-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 text-[#282C3F]">
          <div className="lg:col-span-1">
            <div className="font-extrabold text-2xl text-[#FF3F6C] mb-3 w-11 h-11 border-[3px] border-[#FF3F6C] flex items-center justify-center rounded-sm">M</div>
            <p className="text-xs text-[#696B79] leading-relaxed">India's most modern shopping super-app. Best prices, genuine products, fast delivery.</p>
          </div>
          {[
            { title: "Online Shopping", links: ["Men", "Women", "Kids", "Home & Living", "Beauty", "Electronics"] },
            { title: "Useful Links", links: ["Blog", "Careers", "Site Map", "Corporate Info", "Whitehat"] },
            { title: "Customer Policies", links: ["Contact Us", "FAQ", "Track Orders", "Shipping", "Returns"] },
            { title: "Get the App", links: ["App Store", "Google Play", "Instagram", "Facebook", "Twitter"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-4 text-[#282C3F]">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l} className="text-sm text-[#696B79] hover:text-[#FF3F6C] cursor-pointer transition-colors">{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t py-5 max-w-screen-2xl mx-auto px-10 flex items-center justify-between">
          <p className="text-xs text-[#696B79]">© 2026 NeuShop. All rights reserved.</p>
          <p className="text-xs text-[#696B79]">Made with ♥ in India</p>
        </div>
      </footer>
    </div>
  );
}
