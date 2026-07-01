import React, { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, Search, User, Heart, Bell, Mic, Camera, ChevronDown, Menu, X, ChevronRight } from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { BrandLogo } from "@/components/brand-logo";
import { footerPageHref } from "@/pages/footer-page";
import { demoProducts, getDemoCart, getDemoUser, subscribeDemoStore } from "@/lib/demo-store";

/* ─── MEGA MENU DATA ─── */
const MEGA_MENU: Record<string, { sections: { title: string; items: string[] }[]; banner?: { img: string; label: string } }> = {
  Men: {
    banner: { img: "photo-1617196034183-421b4040d20d", label: "New Arrivals" },
    sections: [
      { title: "Top Wear", items: ["T-Shirts", "Casual Shirts", "Formal Shirts", "Sweatshirts", "Jackets", "Suits & Blazers"] },
      { title: "Bottom Wear", items: ["Jeans", "Casual Trousers", "Formal Trousers", "Shorts", "Track Pants"] },
      { title: "Ethnic Wear", items: ["Kurtas & Kurta Sets", "Sherwanis", "Dhotis", "Nehru Jackets"] },
      { title: "Footwear", items: ["Casual Shoes", "Formal Shoes", "Sneakers", "Sandals & Floaters", "Sports Shoes"] },
    ],
  },
  Women: {
    banner: { img: "photo-1483985988355-763728e1935b", label: "Summer Sale" },
    sections: [
      { title: "Indian Wear", items: ["Kurtas & Suits", "Sarees", "Lehengas", "Ethnic Sets", "Dupattas"] },
      { title: "Western Wear", items: ["Dresses", "Tops & T-Shirts", "Jeans", "Trousers", "Shorts & Skirts"] },
      { title: "Lingerie & Sleepwear", items: ["Bras", "Briefs", "Shapewear", "Nightwear & Loungewear"] },
      { title: "Footwear", items: ["Flats", "Heels", "Boots", "Sandals", "Sports Shoes"] },
    ],
  },
  Kids: {
    sections: [
      { title: "Boys", items: ["T-Shirts", "Shirts", "Jeans", "Trousers", "Shorts", "Ethnic Wear"] },
      { title: "Girls", items: ["Dresses", "Tops", "Leggings", "Kurtas", "Skirts"] },
      { title: "Infants", items: ["Onesies", "Rompers", "Sets", "Ethnic Wear"] },
      { title: "Footwear & Accessories", items: ["Shoes", "Sandals", "School Bags", "Watches"] },
    ],
  },
  "Home & Living": {
    sections: [
      { title: "Bed & Bath", items: ["Bedsheets", "Pillows", "Blankets", "Towels", "Curtains"] },
      { title: "Home Décor", items: ["Clocks", "Wall Art", "Photo Frames", "Vases", "Candles"] },
      { title: "Kitchen", items: ["Cookware", "Storage", "Dinnerware", "Bakeware"] },
      { title: "Furniture", items: ["Chairs", "Tables", "Shelves", "Wardrobes"] },
    ],
  },
  Beauty: {
    sections: [
      { title: "Skin Care", items: ["Moisturisers", "Serums", "Sunscreen", "Face Wash", "Toners"] },
      { title: "Makeup", items: ["Lipsticks", "Foundation", "Mascara", "Eye Shadow", "Blush"] },
      { title: "Hair Care", items: ["Shampoo", "Conditioner", "Hair Oil", "Hair Colour"] },
      { title: "Fragrances", items: ["Perfumes", "Deodorants", "Body Mists"] },
    ],
  },
  Electronics: {
    sections: [
      { title: "Computers", items: ["Laptops", "Monitors", "Keyboards", "Mouse", "Hard Drives"] },
      { title: "Audio", items: ["Earphones", "Headphones", "Speakers", "Soundbars"] },
      { title: "Cameras", items: ["DSLR", "Mirrorless", "Action Cameras", "Lenses"] },
      { title: "Accessories", items: ["Chargers", "Cables", "Power Banks", "Adapters"] },
    ],
  },
  Sports: {
    sections: [
      { title: "Racket Sports", items: ["Badminton", "Tennis", "Table Tennis", "Squash"] },
      { title: "Team Sports", items: ["Cricket", "Football", "Basketball", "Volleyball"] },
      { title: "Fitness", items: ["Dumbbells", "Yoga Mats", "Resistance Bands", "Cycles"] },
      { title: "Apparel", items: ["T-Shirts", "Track Pants", "Compression Wear", "Swimwear"] },
    ],
  },
  Mobiles: {
    sections: [
      { title: "Smartphones", items: ["Apple", "Samsung", "OnePlus", "Xiaomi", "Vivo", "Oppo"] },
      { title: "Tablets", items: ["iPad", "Samsung Tablets", "Lenovo Tabs"] },
      { title: "Cases & Covers", items: ["Back Covers", "Flip Covers", "Tempered Glass"] },
      { title: "Accessories", items: ["Chargers", "Cables", "Earphones", "Power Banks"] },
    ],
  },
  Footwear: {
    sections: [
      { title: "Men's Footwear", items: ["Casual Shoes", "Formal Shoes", "Sports Shoes", "Sandals"] },
      { title: "Women's Footwear", items: ["Flats", "Heels", "Boots", "Sandals", "Wedges"] },
      { title: "Kids' Footwear", items: ["School Shoes", "Sandals", "Sports Shoes"] },
      { title: "Top Brands", items: ["Nike", "Puma", "Adidas", "Bata", "Sketchers", "Crocs"] },
    ],
  },
  Studio: {
    sections: [
      { title: "Premium Fashion", items: ["Designer Wear", "Luxury Bags", "Fine Jewellery"] },
      { title: "Trending", items: ["Streetwear", "Athleisure", "Resort Wear"] },
    ],
  },
};

const NAV_ITEMS = ["Men", "Women", "Kids", "Home & Living", "Beauty", "Electronics", "Sports", "Mobiles", "Footwear", "Studio"] as const;

/* ─── MEGA MENU DROPDOWN ─── */
function MegaMenu({ category }: { category: string }) {
  const data = MEGA_MENU[category];
  if (!data) return null;
  return (
    <div className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t z-50 py-8">
      <div className="max-w-screen-2xl mx-auto px-10 flex gap-8">
        {data.sections.map((sec) => (
          <div key={sec.title} className="min-w-[140px]">
            <h4 className="font-extrabold text-xs uppercase tracking-widest text-[#282C3F] mb-3 pb-2 border-b border-gray-100">{sec.title}</h4>
            <ul className="space-y-2">
              {sec.items.map((item) => (
                <li key={item}>
                  <Link href="/products" className="text-sm text-[#696B79] hover:text-[#FF3F6C] transition-colors block leading-snug">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {data.banner && (
          <div className="ml-auto shrink-0 w-48 relative overflow-hidden rounded-sm">
            <img
              src={`https://images.unsplash.com/${data.banner.img}?w=400&q=80&auto=format&fit=crop`}
              alt={data.banner.label}
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80&auto=format&fit=crop";
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
              <span className="font-bold text-white text-sm">{data.banner.label}</span>
              <span className="text-white/80 text-xs mt-1 flex items-center gap-1">Shop Now <ChevronRight className="w-3 h-3" /></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── MAIN LAYOUT ─── */
export function Layout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileCategory, setOpenMobileCategory] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cart = useSyncExternalStore(subscribeDemoStore, getDemoCart, getDemoCart);
  const user = useSyncExternalStore(subscribeDemoStore, getDemoUser, () => null);
  const itemCount = cart.itemCount;

  const handleSearch = (val: string) => {
    if (val.trim()) setLocation(`/products?search=${encodeURIComponent(val.trim())}`);
  };

  const searchSuggestions = useMemo(() => {
    const terms = new Map<string, { label: string; sub: string }>();
    demoProducts.forEach((product) => {
      terms.set(product.name, { label: product.name, sub: product.brand || product.categoryName || "Product" });
      if (product.brand) terms.set(product.brand, { label: product.brand, sub: "Brand" });
      if (product.categoryName) terms.set(product.categoryName, { label: product.categoryName, sub: "Category" });
    });

    const needle = searchValue.trim().toLowerCase();
    const all = Array.from(terms.values());
    return (needle
      ? all.filter((item) => `${item.label} ${item.sub}`.toLowerCase().includes(needle))
      : all
    ).slice(0, 6);
  }, [searchValue]);

  const showSearchSuggestions = searchFocused && searchSuggestions.length > 0;

  const chooseSuggestion = (label: string) => {
    setSearchValue("");
    setSearchFocused(false);
    handleSearch(label);
  };

  const renderSearchSuggestions = () => (
    showSearchSuggestions && (
      <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 shadow-xl rounded-sm overflow-hidden z-[70]">
        {searchSuggestions.map((item) => (
          <button
            key={`${item.label}-${item.sub}`}
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => chooseSuggestion(item.label)}
            className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#FFF0F3] transition-colors border-b border-gray-100 last:border-0"
          >
            <Search className="w-4 h-4 text-[#FF3F6C] shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-[#282C3F] truncate">{item.label}</span>
              <span className="block text-xs text-[#696B79] truncate">{item.sub}</span>
            </span>
          </button>
        ))}
      </div>
    )
  );

  const handleMouseEnter = (cat: string) => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setHoveredCategory(cat);
  };

  const handleMouseLeave = () => {
    hoverTimeout.current = setTimeout(() => setHoveredCategory(null), 150);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#F5F5F6]">

      {/* ═══ HEADER ═══ */}
      <header className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">

        {/* Row 1: Logo + Search + Icons */}
        <div className="max-w-screen-2xl mx-auto px-4 lg:px-10 h-16 flex items-center gap-3 md:gap-6">

          {/* Logo */}
          <Link href="/" className="shrink-0 flex items-center">
            <BrandLogo size="header" />
          </Link>

          {/* Search — Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#696B79] pointer-events-none" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 120)}
              onKeyDown={(e) => { if (e.key === "Enter") { handleSearch(searchValue); setSearchValue(""); } }}
              placeholder="Search for brands, products and more"
              className="w-full h-11 pl-10 pr-4 bg-[#F5F5F6] border border-gray-200 rounded-sm focus:bg-white focus:border-[#282C3F] outline-none text-sm text-[#282C3F] placeholder:text-[#696B79]"
            />
            {renderSearchSuggestions()}
          </div>

          {/* Search — Mobile */}
          <div className="flex md:hidden flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#696B79] pointer-events-none" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 120)}
              onKeyDown={(e) => { if (e.key === "Enter") { handleSearch(searchValue); setSearchValue(""); } }}
              placeholder="Search products..."
              className="w-full h-9 pl-9 pr-16 rounded-full bg-[#F5F5F6] border border-gray-200 focus:bg-white focus:border-gray-400 outline-none text-sm"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-[#696B79]">
              <Mic className="w-4 h-4" />
              <Camera className="w-4 h-4" />
            </div>
            {renderSearchSuggestions()}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-1 md:gap-5 shrink-0">
            <Link href={user ? "/profile" : "/login"} className="hidden md:flex flex-col items-center gap-0.5 group cursor-pointer">
              <User className="w-5 h-5 text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors" />
              <span className="text-[11px] font-semibold text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors">{user ? "Account" : "Login"}</span>
            </Link>
            <Link href="/wishlist" className="hidden md:flex flex-col items-center gap-0.5 group cursor-pointer">
              <Heart className="w-5 h-5 text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors" />
              <span className="text-[11px] font-semibold text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors">Wishlist</span>
            </Link>
            <Link href="/cart" className="flex flex-col items-center gap-0.5 group cursor-pointer">
              <div className="relative">
                <ShoppingCart className="w-5 h-5 text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-0.5 rounded-full bg-[#FF3F6C] text-[10px] font-bold text-white flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </div>
              <span className="hidden md:block text-[11px] font-semibold text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors">Bag</span>
            </Link>
            <Link
              href={user ? "/profile" : "/login"}
              className="md:hidden shrink-0 px-2.5 py-1.5 rounded-full border border-[#FF3F6C]/25 bg-[#FFF0F3] text-[10px] font-extrabold text-[#FF3F6C] uppercase"
            >
              {user ? "Profile" : "Login"}
            </Link>
            <button className="md:hidden p-1 text-[#282C3F]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Row 2: Category Nav (Desktop) + Mega Menu */}
        <div
          className="hidden md:block border-t border-gray-100 relative"
          onMouseLeave={handleMouseLeave}
        >
          <div className="max-w-screen-2xl mx-auto px-4 lg:px-10">
            <nav className="flex items-center">
              {NAV_ITEMS.map((cat) => (
                <div
                  key={cat}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(cat)}
                >
                  <Link
                    href="/products"
                    className={`block px-3 lg:px-4 xl:px-5 py-3 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 ${
                      hoveredCategory === cat
                        ? "text-[#FF3F6C] border-[#FF3F6C]"
                        : "text-[#282C3F] hover:text-[#FF3F6C] border-transparent hover:border-[#FF3F6C]"
                    }`}
                  >
                    {cat}
                  </Link>
                </div>
              ))}
              <Link href="/notifications" className="ml-auto shrink-0 flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#282C3F] cursor-pointer hover:text-[#FF3F6C] transition-colors">
                <Bell className="w-4 h-4" />
                <span className="hidden lg:inline">Notifications</span>
              </Link>
            </nav>
          </div>
          {/* Mega Menu Panel */}
          {hoveredCategory && (
            <div onMouseEnter={() => { if (hoverTimeout.current) clearTimeout(hoverTimeout.current); }}>
              <MegaMenu category={hoveredCategory} />
            </div>
          )}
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
        <div className="md:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileMenuOpen(false)}>
          <div className="bg-white w-80 h-full shadow-2xl flex flex-col overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 px-5 py-4 border-b bg-white">
              <BrandLogo size="mobile" />
              <button className="ml-auto text-[#282C3F]" onClick={() => setMobileMenuOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-5 py-4 bg-[#FFF0F3] border-b">
              <div className="text-xs font-bold text-[#696B79] uppercase tracking-wide">{user ? "Signed in as" : "Welcome"}</div>
              <div className="font-extrabold text-[#282C3F] mt-0.5">{user?.name ?? "Login for faster checkout"}</div>
              <div className="flex gap-2 mt-3">
                <Link
                  href={user ? "/profile" : "/login"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 bg-[#FF3F6C] text-white text-xs font-extrabold py-2 rounded-sm text-center"
                >
                  {user ? "PROFILE" : "LOGIN"}
                </Link>
                {!user && (
                  <Link
                    href="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 border border-[#FF3F6C] text-[#FF3F6C] text-xs font-extrabold py-2 rounded-sm text-center"
                  >
                    SIGN UP
                  </Link>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 px-5 py-3 border-b">
              <Link
                href="/notifications"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-[#282C3F] text-xs font-extrabold py-2.5 rounded-sm"
              >
                <Bell className="w-4 h-4 text-[#FF3F6C]" /> ALERTS
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-white border border-gray-200 text-[#282C3F] text-xs font-extrabold py-2.5 rounded-sm"
              >
                <Heart className="w-4 h-4 text-[#FF3F6C]" /> WISHLIST
              </Link>
            </div>
            <div className="flex-1 py-2">
              {NAV_ITEMS.map((cat) => {
                const open = openMobileCategory === cat;
                const data = MEGA_MENU[cat];
                return (
                  <div key={cat} className="border-b border-gray-100 last:border-0">
                    <button
                      className="w-full flex items-center justify-between px-5 py-3.5 text-sm font-bold text-[#282C3F] hover:text-[#FF3F6C] hover:bg-pink-50 transition-colors"
                      onClick={() => setOpenMobileCategory(open ? null : cat)}
                    >
                      {cat}
                      {data && <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180 text-[#FF3F6C]" : "text-[#696B79]"}`} />}
                    </button>
                    {open && data && (
                      <div className="bg-gray-50 px-5 pb-4">
                        {data.sections.map((sec) => (
                          <div key={sec.title} className="mt-3">
                            <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#696B79] mb-2">{sec.title}</div>
                            <div className="flex flex-wrap gap-1.5">
                              {sec.items.map((item) => (
                                <Link
                                  key={item}
                                  href="/products"
                                  className="text-xs bg-white border border-gray-200 rounded-full px-3 py-1 text-[#282C3F] hover:border-[#FF3F6C] hover:text-[#FF3F6C] transition-colors"
                                  onClick={() => setMobileMenuOpen(false)}
                                >
                                  {item}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1 pb-[56px] md:pb-0">{children}</main>

      {/* MOBILE BOTTOM NAV */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex items-center h-[56px] z-50 shadow-[0_-2px_12px_rgba(0,0,0,0.08)]">
        {[
          { href: "/", label: "Home", icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2}><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg> },
          { href: "/products", label: "Shop", icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></svg> },
          { href: "/categories", label: "Categories", icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2}><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><circle cx="3" cy="6" r="1" fill="currentColor" /><circle cx="3" cy="12" r="1" fill="currentColor" /><circle cx="3" cy="18" r="1" fill="currentColor" /></svg> },
          { href: "/cart", label: "Bag", icon: <div className="relative"><ShoppingCart className="w-5 h-5" />{itemCount > 0 && <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#FF3F6C] text-[9px] font-bold text-white flex items-center justify-center">{itemCount}</span>}</div> },
        ].map(({ href, label, icon }) => {
          const active = location === href || (href !== "/" && location.startsWith(href));
          return (
            <Link key={href} href={href} className={`relative flex flex-col items-center justify-center w-full h-full gap-0.5 transition-colors ${active ? "text-[#FF3F6C]" : "text-[#696B79]"}`}>
              {active && <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#FF3F6C] rounded-b" />}
              <div className={active ? "scale-110 transition-transform" : ""}>{icon}</div>
              <span className="text-[10px] font-bold leading-none">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* DESKTOP FOOTER */}
      <footer className="hidden md:block bg-white border-t mt-10">
        {/* Top stripe */}
        <div className="bg-[#282C3F] py-5">
          <div className="max-w-screen-2xl mx-auto px-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-white">
            {[
              { icon: "🚚", title: "FREE DELIVERY", sub: "On orders above ₹499" },
              { icon: "↩️", title: "EASY RETURNS", sub: "Hassle-free 30-day returns" },
              { icon: "✅", title: "100% GENUINE", sub: "Quality guaranteed" },
              { icon: "🔒", title: "SECURE PAYMENTS", sub: "100% protected checkout" },
            ].map((t) => (
              <div key={t.title} className="flex items-center gap-3">
                <span className="text-2xl">{t.icon}</span>
                <div>
                  <div className="font-extrabold text-xs tracking-widest">{t.title}</div>
                  <div className="text-gray-400 text-xs">{t.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main footer columns */}
        <div className="max-w-screen-2xl mx-auto px-10 py-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <BrandLogo size="footer" className="mb-3" />
            <p className="text-sm text-[#696B79] leading-relaxed max-w-xs mb-4">Trend Wave brings premium shopping, trending styles, genuine products, and fast delivery together in one modern experience.</p>
            <div className="flex gap-2">
              {[
                { icon: <FaApple className="w-5 h-5" />, href: "/app-store", top: "Download on the", bottom: "App Store" },
                { icon: <FaGooglePlay className="w-4 h-4" />, href: "/google-play", top: "Get it on", bottom: "Google Play" },
              ].map((app) => (
                <Link key={app.href} href={app.href} className="bg-[#282C3F] text-white text-xs px-3 py-2 rounded flex items-center gap-2 cursor-pointer hover:bg-[#FF3F6C] transition-colors">
                  <span className="flex h-6 w-6 items-center justify-center shrink-0">{app.icon}</span>
                  <div>
                    <div className="text-[8px] text-gray-400 leading-none">{app.top}</div>
                    <div className="font-bold leading-tight">{app.bottom}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {[
            { title: "Online Shopping", links: ["Men", "Women", "Kids", "Home & Living", "Beauty", "Electronics", "Sports"] },
            { title: "Quick Links", links: ["Blog", "Careers", "Site Map", "Corporate Info", "Press"] },
            { title: "Customer Help", links: ["Contact Us", "FAQ", "Track Orders", "Shipping Info", "Easy Returns"] },
            { title: "Policies", links: ["Privacy Policy", "Terms of Use", "Cookie Policy", "Grievance Officer"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-extrabold text-xs uppercase tracking-widest mb-4 text-[#282C3F]">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link href={l === "Track Orders" ? "/orders/track" : footerPageHref(l)} className="text-sm text-[#696B79] hover:text-[#FF3F6C] transition-colors">{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social + Bottom bar */}
        <div className="border-t">
          <div className="max-w-screen-2xl mx-auto px-10 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#696B79]">© 2026 Trend Wave</p>
            <div className="flex items-center gap-3">
              {["Instagram", "Facebook", "Twitter", "YouTube"].map((s) => (
                <Link key={s} href={footerPageHref(s)} className="text-xs text-[#696B79] hover:text-[#FF3F6C] transition-colors font-medium">{s}</Link>
              ))}
            </div>
            <p className="text-xs text-[#696B79]">Made with ♥ in India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
