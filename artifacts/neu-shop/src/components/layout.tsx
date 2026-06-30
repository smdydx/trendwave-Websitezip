import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, Search, User, Menu, Home, Grid, Heart, Bell, Mic, Camera, MapPin, ChevronDown, Zap } from "lucide-react";
import { useGetCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { getSessionId } from "@/lib/session";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const sessionId = getSessionId();
  const { data: cart } = useGetCart(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetCartQueryKey({ sessionId }) } }
  );

  const itemCount = cart?.itemCount || 0;
  
  // Custom Myntra "M" logo
  const MyntraLogo = () => (
    <svg viewBox="0 0 40 40" className="w-8 h-8 md:w-10 md:h-10 text-[#FF3F6C]" fill="currentColor">
      <path d="M 28 8 L 22 20 L 16 8 L 10 20 L 4 8 L 4 32 L 10 32 L 10 17 L 16 29 L 22 17 L 22 32 L 28 32 L 28 8 Z" strokeWidth="2" stroke="currentColor" strokeLinejoin="round" />
    </svg>
  );

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 w-full bg-white shadow-sm border-b">
        <div className="flex flex-col">
          {/* Main Top Nav Row */}
          <div className="container mx-auto px-3 h-14 flex items-center gap-3">
            {/* Logo */}
            <Link href="/" className="shrink-0 flex items-center">
               <div className="font-extrabold text-2xl text-[#FF3F6C] uppercase tracking-tighter flex items-center justify-center relative w-8 h-8 border-[3px] border-[#FF3F6C] rounded-sm">
                 <span className="absolute -top-0.5">M</span>
               </div>
            </Link>

            {/* Search Bar - Mobile */}
            <div className="flex-1 flex md:hidden relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for brands, products..."
                className="w-full h-9 pl-9 pr-14 rounded-full bg-muted/60 border border-transparent focus:bg-white focus:border-border outline-none text-sm"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setLocation(`/products?search=${e.currentTarget.value}`);
                  }
                }}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-muted-foreground">
                <Mic className="w-4 h-4" />
                <Camera className="w-4 h-4" />
              </div>
            </div>

            {/* Search Bar - Desktop */}
            <div className="flex-1 hidden md:flex max-w-xl mx-8 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for products, brands and more"
                className="w-full h-10 pl-10 pr-4 bg-muted/30 border rounded focus:bg-white focus:border-border outline-none text-sm"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setLocation(`/products?search=${e.currentTarget.value}`);
                  }
                }}
              />
            </div>

            {/* Icons - Right */}
            <div className="flex items-center gap-3 shrink-0 text-[#282C3F]">
              <button className="relative hidden md:block">
                <Bell className="w-5 h-5 md:w-6 md:h-6" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-[#FF3F6C] rounded-full"></span>
              </button>
              <button className="hidden sm:block">
                <Heart className="w-5 h-5 md:w-6 md:h-6" />
              </button>
              <Link href="/cart" className="relative">
                <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
                {itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#FF3F6C] text-[10px] font-bold text-white flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
              <button className="hidden sm:block">
                <User className="w-5 h-5 md:w-6 md:h-6" />
              </button>
            </div>
          </div>
          
          {/* Location Row - Mobile Only */}
          <div className="md:hidden container mx-auto px-3 h-8 border-t flex items-center text-xs text-[#282C3F]">
            <span className="text-muted-foreground mr-1">Deliver to</span> 
            <span className="font-semibold truncate max-w-[150px]">MUMBAI - 400001</span>
            <ChevronDown className="w-3 h-3 ml-0.5" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-[56px] md:pb-0 bg-white md:bg-gray-50">{children}</main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex items-center justify-between px-2 h-[56px] z-50 pb-safe shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <Link href="/" className={`flex flex-col items-center justify-center w-full h-full relative ${location === "/" ? "text-[#FF3F6C]" : "text-[#282C3F]"}`}>
          {location === "/" && <div className="absolute top-0 w-8 h-0.5 bg-[#FF3F6C] rounded-b-sm" />}
          <div className="mt-1">
             <div className="w-6 h-6 border-[2px] border-current flex items-center justify-center rounded-sm mx-auto mb-0.5 relative">
               <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[6px] border-b-current absolute -top-2"></div>
               <div className="w-1.5 h-2 bg-current rounded-t-sm absolute bottom-0"></div>
             </div>
          </div>
          <span className="text-[10px] font-bold">Home</span>
        </Link>
        <Link href="/products" className={`flex flex-col items-center justify-center w-full h-full relative ${location === "/products" ? "text-[#FF3F6C]" : "text-[#282C3F]"}`}>
          {location === "/products" && <div className="absolute top-0 w-8 h-0.5 bg-[#FF3F6C] rounded-b-sm" />}
          <div className="mt-1 flex items-center justify-center mb-0.5 w-6 h-6">
            <span className="font-serif italic font-bold tracking-tighter text-lg">fwd</span>
          </div>
          <span className="text-[10px] font-bold">Fwd</span>
        </Link>
        <Link href="/categories" className={`flex flex-col items-center justify-center w-full h-full relative ${location === "/categories" ? "text-[#FF3F6C]" : "text-[#282C3F]"}`}>
          {location === "/categories" && <div className="absolute top-0 w-8 h-0.5 bg-[#FF3F6C] rounded-b-sm" />}
          <div className="mt-1 flex items-center justify-center mb-0.5 w-6 h-6">
            <span className="font-serif tracking-widest text-sm uppercase">Luxe</span>
          </div>
          <span className="text-[10px] font-bold">Luxe</span>
        </Link>
        <Link href="/cart" className={`flex flex-col items-center justify-center w-full h-full relative ${location === "/cart" ? "text-[#FF3F6C]" : "text-[#282C3F]"}`}>
          {location === "/cart" && <div className="absolute top-0 w-8 h-0.5 bg-[#FF3F6C] rounded-b-sm" />}
          <div className="mt-1 relative mb-0.5">
            <ShoppingCart className="w-6 h-6" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#FF3F6C] text-[8px] font-bold text-white flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold">Bag</span>
        </Link>
      </nav>
      
      {/* Desktop Footer (Hidden on mobile) */}
      <footer className="hidden md:block bg-[#FAFBFC] border-t py-12 mt-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-[#282C3F]">
          <div>
            <h4 className="font-bold mb-4 text-xs uppercase tracking-wider">Online Shopping</h4>
            <ul className="space-y-2 text-sm text-[#696B79]">
              <li className="hover:text-[#282C3F] cursor-pointer">Men</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Women</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Kids</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Home & Living</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Beauty</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Gift Cards</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-xs uppercase tracking-wider">Useful Links</h4>
            <ul className="space-y-2 text-sm text-[#696B79]">
              <li className="hover:text-[#282C3F] cursor-pointer">Blog</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Careers</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Site Map</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Corporate Information</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Whitehat</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-xs uppercase tracking-wider">Customer Policies</h4>
            <ul className="space-y-2 text-sm text-[#696B79]">
              <li className="hover:text-[#282C3F] cursor-pointer">Contact Us</li>
              <li className="hover:text-[#282C3F] cursor-pointer">FAQ</li>
              <li className="hover:text-[#282C3F] cursor-pointer">T&C</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Terms Of Use</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Track Orders</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Shipping</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Cancellation</li>
              <li className="hover:text-[#282C3F] cursor-pointer">Returns</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-xs uppercase tracking-wider">Experience Myntra App on Mobile</h4>
            <div className="flex gap-2 mb-6">
              <div className="bg-black text-white px-3 py-1 rounded-md text-xs cursor-pointer flex items-center justify-center">App Store</div>
              <div className="bg-black text-white px-3 py-1 rounded-md text-xs cursor-pointer flex items-center justify-center">Google Play</div>
            </div>
            <h4 className="font-bold mb-4 text-xs uppercase tracking-wider">Keep in touch</h4>
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400"></div>
              <div className="w-8 h-8 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400"></div>
              <div className="w-8 h-8 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400"></div>
              <div className="w-8 h-8 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
