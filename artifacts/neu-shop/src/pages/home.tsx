import React, { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  useListBanners,
  useListCategories,
  useGetFeaturedProducts,
  useGetNewArrivals,
  type Product,
} from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronRight, ChevronLeft, Truck, RefreshCcw, ShieldCheck, CreditCard, Flame } from "lucide-react";

/* ─── helpers ─── */
const W = "max-w-screen-2xl mx-auto px-4 md:px-8 lg:px-10";
const DIVIDER = <div className="h-3 bg-[#F5F5F6] w-full" />;
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&q=80&auto=format&fit=crop";

/* ─── HERO COLLAGE SLIDES ─── */
const HERO_SLIDES = [
  {
    id: 0,
    bgFrom: "#0d0208",
    bgTo: "#1a0512",
    accent: "#FF3F6C",
    tag: "TREND WAVE EXCLUSIVE · NEW SEASON",
    lines: ["FASHION", "SALE UP TO", "70% OFF"],
    sub: "Top brands · Trending styles · Free delivery",
    cta: "SHOP FASHION",
    href: "/products?categoryId=2",
    main:   "photo-1483985988355-763728e1935b",
    side1:  "photo-1529139574466-a303027c1d8b",
    side2:  "photo-1542291026-7eec264c27ff",
    floatImg: "photo-1611591437281-460bfbe1220a",
  },
  {
    id: 1,
    bgFrom: "#03060f",
    bgTo: "#060d20",
    accent: "#60A5FA",
    tag: "MEGA TECH SALE · LIMITED TIME",
    lines: ["TOP TECH", "BEST PRICES", "ON GADGETS"],
    sub: "Mobiles · Laptops · Headphones · Cameras",
    cta: "SHOP ELECTRONICS",
    href: "/products?categoryId=1",
    main:   "photo-1498049794561-7780e7231661",
    side1:  "photo-1610945265064-0e34e5519bbf",
    side2:  "photo-1491933382434-500287f9b54b",
    floatImg: "photo-1585386959984-a4155224a1ad",
  },
  {
    id: 2,
    bgFrom: "#060210",
    bgTo: "#110420",
    accent: "#A78BFA",
    tag: "BEAUTY BONANZA · EXCLUSIVE OFFERS",
    lines: ["BEAUTY &", "SKINCARE", "UP TO 60% OFF"],
    sub: "Skincare · Haircare · Makeup · Fragrance",
    cta: "SHOP BEAUTY",
    href: "/products?categoryId=4",
    main:   "photo-1522335789203-aabd1fc54bc9",
    side1:  "photo-1556228720-195a672e8a03",
    side2:  "photo-1503236823255-170f4bed4a76",
    floatImg: "photo-1523293182086-7651a899d37f",
  },
  {
    id: 3,
    bgFrom: "#030a04",
    bgTo: "#071410",
    accent: "#34D399",
    tag: "SPORTS SEASON · GEAR UP NOW",
    lines: ["SPORTS &", "FITNESS GEAR", "FLAT 40% OFF"],
    sub: "Running · Training · Outdoor · Yoga",
    cta: "SHOP SPORTS",
    href: "/products?categoryId=5",
    main:   "photo-1526401281623-18a4ce85d95d",
    side1:  "photo-1491553895911-0055eca6402d",
    side2:  "photo-1517963879433-6ad2b056d712",
    floatImg: "photo-1550259979-ed79b48d2a30",
  },
];

const SLIDE_DURATION = 4800;

/* ─── HERO COLLAGE SLIDER COMPONENT ─── */
const textVariants: any = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] } }),
};

const imgVariants: any = {
  hidden: { opacity: 0, scale: 1.08 },
  show: (i: number) => ({ opacity: 1, scale: 1, transition: { delay: 0.1 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] } }),
};

function HeroSlider({ onSlideChange }: { onSlideChange?: (index: number) => void }) {
  const [cur, setCur] = useState(0);
  const [prog, setProg] = useState(0);
  const [paused, setPaused] = useState(false);
  const progRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const TICK = 50;

  const go = (i: number) => { setCur(i); onSlideChange?.(i); setProg(0); };
  const prev = () => go((cur - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => go((cur + 1) % HERO_SLIDES.length);

  useEffect(() => {
    if (paused) return;
    progRef.current = setInterval(() => {
      setProg((p) => {
        if (p >= 100) {
          setCur((c) => {
            const nextIndex = (c + 1) % HERO_SLIDES.length;
            onSlideChange?.(nextIndex);
            return nextIndex;
          });
          return 0;
        }
        return p + (TICK / SLIDE_DURATION) * 100;
      });
    }, TICK);
    return () => { if (progRef.current) clearInterval(progRef.current); };
  }, [paused, cur]);

  const s = HERO_SLIDES[cur];

  return (
    <div
      className="relative w-full overflow-hidden select-none"
      style={{ height: "clamp(260px, 52vw, 620px)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={cur}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex"
          style={{ background: `linear-gradient(135deg, ${s.bgFrom} 0%, ${s.bgTo} 100%)` }}
        >
          {/* ── grain overlay ── */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "200px 200px" }}
          />

          {/* ── left: text panel ── */}
          <div className="relative z-10 flex flex-col justify-center pl-5 sm:pl-8 md:pl-12 lg:pl-20 pr-2 w-[44%] sm:w-[42%] md:w-[40%]">
            <motion.p
              custom={0} variants={textVariants} initial="hidden" animate="show"
              className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-2 sm:mb-3"
              style={{ color: s.accent }}
            >
              {s.tag}
            </motion.p>
            <div className="mb-3 sm:mb-4">
              {s.lines.map((line, i) => (
                <motion.div
                  key={line} custom={i + 1} variants={textVariants} initial="hidden" animate="show"
                  className="font-black uppercase leading-none text-white"
                  style={{ fontSize: "clamp(1.4rem, 4.2vw, 4rem)", lineHeight: 1.05, letterSpacing: "-0.02em" }}
                >
                  {i === 1
                    ? <span style={{ WebkitTextStroke: `1px ${s.accent}`, color: "transparent" }}>{line}</span>
                    : line}
                </motion.div>
              ))}
            </div>
            <motion.p
              custom={4} variants={textVariants} initial="hidden" animate="show"
              className="text-white/50 text-[10px] sm:text-xs md:text-sm font-medium mb-4 sm:mb-6 hidden sm:block"
            >
              {s.sub}
            </motion.p>
            <motion.div custom={5} variants={textVariants} initial="hidden" animate="show">
              <Link
                href={s.href}
                className="inline-flex items-center gap-2 font-extrabold uppercase tracking-widest text-[10px] sm:text-xs px-4 sm:px-6 py-2 sm:py-3 transition-all duration-200 hover:gap-3"
                style={{ background: s.accent, color: "#fff" }}
              >
                {s.cta} <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </Link>
            </motion.div>
          </div>

          {/* ── right: collage images ── */}
          <div className="relative flex-1 flex gap-1.5 sm:gap-2 md:gap-3 p-2 sm:p-3 md:p-4 lg:p-6 overflow-hidden">
            {/* main large image */}
            <motion.div
              custom={0} variants={imgVariants} initial="hidden" animate="show"
              className="relative flex-[2] rounded-lg overflow-hidden min-w-0"
              style={{ boxShadow: `0 0 60px ${s.accent}22` }}
            >
              <img
                src={`https://images.unsplash.com/${s.main}?w=800&q=85&auto=format&fit=crop`}
                alt="hero"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${s.bgFrom}99 0%, transparent 60%)` }} />
            </motion.div>

            {/* side stack */}
            <div className="flex flex-col gap-1.5 sm:gap-2 md:gap-3 flex-1 min-w-0">
              <motion.div
                custom={1} variants={imgVariants} initial="hidden" animate="show"
                className="relative flex-1 rounded-lg overflow-hidden"
                style={{ boxShadow: `0 0 40px ${s.accent}18` }}
              >
                <img
                  src={`https://images.unsplash.com/${s.side1}?w=400&q=80&auto=format&fit=crop`}
                  alt="side 1"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${s.bgFrom}88 0%, transparent 50%)` }} />
                {/* floating accent badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6, type: "spring", stiffness: 300, damping: 20 }}
                  className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 text-[8px] sm:text-[10px] font-black uppercase px-1.5 sm:px-2 py-0.5 sm:py-1 rounded"
                  style={{ background: s.accent, color: "#fff" }}
                >
                  HOT
                </motion.div>
              </motion.div>

              <motion.div
                custom={2} variants={imgVariants} initial="hidden" animate="show"
                className="relative flex-1 rounded-lg overflow-hidden"
                style={{ boxShadow: `0 0 40px ${s.accent}18` }}
              >
                <img
                  src={`https://images.unsplash.com/${s.side2}?w=400&q=80&auto=format&fit=crop`}
                  alt="side 2"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${s.bgFrom}88 0%, transparent 50%)` }} />
              </motion.div>

              {/* floating pill — desktop only */}
              <motion.div
                custom={3} variants={imgVariants} initial="hidden" animate="show"
                className="relative flex-1 rounded-lg overflow-hidden hidden md:block"
              >
                <img
                  src={`https://images.unsplash.com/${s.floatImg}?w=400&q=80&auto=format&fit=crop`}
                  alt="accent"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${s.bgFrom}88 0%, transparent 50%)` }} />
              </motion.div>
            </div>
          </div>

          {/* ── decorative accent line ── */}
          <div
            className="absolute left-0 top-[15%] w-1 h-[70%] rounded-r-full hidden md:block"
            style={{ background: `linear-gradient(to bottom, transparent, ${s.accent}, transparent)` }}
          />
        </motion.div>
      </AnimatePresence>

      {/* ── arrow nav ── */}
      <button
        onClick={prev}
        className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10 bg-black/30 text-white hover:bg-black/60 transition-all"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10 bg-black/30 text-white hover:bg-black/60 transition-all"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* ── bottom: dots + progress ── */}
      <div className="absolute bottom-0 inset-x-0 z-20">
        {/* progress bar */}
        <div className="h-[2px] bg-white/10 w-full">
          <motion.div
            className="h-full"
            style={{ width: `${prog}%`, background: s.accent }}
            transition={{ ease: "linear" }}
          />
        </div>
        {/* dots */}
        <div className="flex items-center justify-center gap-2 py-2 sm:py-3">
          {HERO_SLIDES.map((hs, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === cur ? 24 : 6,
                height: 6,
                background: i === cur ? hs.accent : "rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const CAT_ICONS = [
  { name: "Fashion",     img: "photo-1483985988355-763728e1935b", id: 2, accent: "#FF3F6C", from: "#2a0510", to: "#1a020c" },
  { name: "Beauty",      img: "photo-1522335789203-aabd1fc54bc9", id: 4, accent: "#A78BFA", from: "#130820", to: "#0a0414" },
  { name: "Footwear",    img: "photo-1542291026-7eec264c27ff",  id: 7, accent: "#F59E0B", from: "#1f1002", to: "#120900" },
  { name: "Home Living", img: "photo-1555041469-a586c61ea9bc",  id: 3, accent: "#34D399", from: "#041a0d", to: "#021007" },
  { name: "Accessories", img: "photo-1611591437281-460bfbe1220a", id: 2, accent: "#60A5FA", from: "#030d1f", to: "#010812" },
  { name: "Mobiles",     img: "photo-1610945265064-0e34e5519bbf", id: 8, accent: "#FB923C", from: "#1e0d02", to: "#120701" },
  { name: "Electronics", img: "photo-1498049794561-7780e7231661", id: 1, accent: "#38BDF8", from: "#021520", to: "#010c14" },
  { name: "View All",    img: "photo-1526401281623-18a4ce85d95d", id: 0, accent: "#FF3F6C", from: "#2a0510", to: "#080808" },
];

const CRAZY_DEALS = [
  { img: "photo-1529139574466-a303027c1d8b", label: "MIN. 50% OFF", sub: "Trendy Styles", brands: "H&M | MANGO" },
  { img: "photo-1522337360788-8b13dee7a37e", label: "UNDER ₹399",  sub: "Skincare Essentials", brands: "plum | DOT&KEY" },
  { img: "photo-1491553895911-0055eca6402d", label: "FLAT 40% OFF", sub: "Sneaker Store", brands: "PUMA | NIKE" },
  { img: "photo-1543163521-1bf539c55dd2", label: "UP TO 60% OFF", sub: "Premium Watches", brands: "FOSSIL | CASIO" },
  { img: "photo-1515886657613-9f3515b0c78f", label: "MIN. 55% OFF", sub: "Western Wear", brands: "VERO MODA | AND" },
  { img: "photo-1618354691373-d851c5c3a990", label: "40–60% OFF",   sub: "Denim Edit",   brands: "LEVI'S | LEE" },
];

const DEAL_OF_DAY = [
  { img: "photo-1523381210434-271e8be1f52b", brand: "ROADSTER", disc: "MIN. 70% OFF" },
  { img: "photo-1549298916-b41d501d3772", brand: "BATA",     disc: "UNDER ₹999" },
  { img: "photo-1512436991641-6745cdb1723f", brand: "ONLY",     disc: "FLAT 60% OFF" },
  { img: "photo-1525966222134-fcfa99b8ae77", brand: "VANS",     disc: "MIN. 50% OFF" },
  { img: "photo-1620799140408-edc6dcb6d633", brand: "W",        disc: "40–60% OFF" },
  { img: "photo-1503341455253-b2e723bb3dbb", brand: "MAC",      disc: "FLAT 20% OFF" },
];

const FULL_WIDTH_SLIDES = [
  { img: "photo-1483985988355-763728e1935b", title: "Fashion Week Edit", sub: "New season styles" },
  { img: "photo-1542291026-7eec264c27ff", title: "Sneaker Wall", sub: "Street-ready drops" },
  { img: "photo-1522335789203-aabd1fc54bc9", title: "Beauty Essentials", sub: "Glow kits and combos" },
  { img: "photo-1555041469-a586c61ea9bc", title: "Home Refresh", sub: "Soft living upgrades" },
  { img: "photo-1611591437281-460bfbe1220a", title: "Accessories Bar", sub: "Finishing touches" },
];

const FALLBACK_FEATURED_PRODUCTS: Product[] = [
  {
    id: 9001,
    name: "Premium Oversized Streetwear Tee",
    price: 799,
    originalPrice: 1499,
    discount: 47,
    imageUrl: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500&q=80&auto=format&fit=crop",
    rating: 4.4,
    reviewCount: 1280,
    categoryId: 2,
    categoryName: "Fashion",
    brand: "ROADSTER",
    tags: "fashion,deal",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: 9002,
    name: "Classic Court Sneakers",
    price: 1299,
    originalPrice: 2599,
    discount: 50,
    imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&auto=format&fit=crop",
    rating: 4.6,
    reviewCount: 2140,
    categoryId: 7,
    categoryName: "Footwear",
    brand: "BATA",
    tags: "footwear,sneakers",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: 9003,
    name: "Wireless Bass Headphones",
    price: 1899,
    originalPrice: 3999,
    discount: 53,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&auto=format&fit=crop",
    rating: 4.5,
    reviewCount: 956,
    categoryId: 1,
    categoryName: "Electronics",
    brand: "NEU TECH",
    tags: "audio,electronics",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: 9004,
    name: "Daily Glow Skincare Kit",
    price: 649,
    originalPrice: 1299,
    discount: 50,
    imageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80&auto=format&fit=crop",
    rating: 4.3,
    reviewCount: 740,
    categoryId: 4,
    categoryName: "Beauty",
    brand: "PLUM",
    tags: "beauty,skincare",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: 9005,
    name: "Athletic Training Shoes",
    price: 2199,
    originalPrice: 4499,
    discount: 51,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&auto=format&fit=crop",
    rating: 4.7,
    reviewCount: 1760,
    categoryId: 5,
    categoryName: "Sports",
    brand: "PUMA",
    tags: "sports,shoes",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: 9006,
    name: "Minimal Gold Bracelet",
    price: 499,
    originalPrice: 999,
    discount: 50,
    imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80&auto=format&fit=crop",
    rating: 4.2,
    reviewCount: 420,
    categoryId: 2,
    categoryName: "Accessories",
    brand: "STUDIO",
    tags: "accessories",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
];

const FALLBACK_NEW_ARRIVALS: Product[] = [
  {
    id: 9011,
    name: "New Season Linen Shirt",
    price: 999,
    originalPrice: 1899,
    discount: 47,
    imageUrl: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&q=80&auto=format&fit=crop",
    rating: 4.4,
    reviewCount: 638,
    categoryId: 2,
    categoryName: "Fashion",
    brand: "LEVI'S",
    tags: "new,fashion",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: 9012,
    name: "Smartphone Pro Max Case",
    price: 399,
    originalPrice: 799,
    discount: 50,
    imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=80&auto=format&fit=crop",
    rating: 4.1,
    reviewCount: 310,
    categoryId: 8,
    categoryName: "Mobiles",
    brand: "NEU MOBILE",
    tags: "mobile,new",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: 9013,
    name: "Soft Touch Home Cushion Set",
    price: 899,
    originalPrice: 1699,
    discount: 47,
    imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80&auto=format&fit=crop",
    rating: 4.5,
    reviewCount: 520,
    categoryId: 3,
    categoryName: "Home & Kitchen",
    brand: "HOME EDIT",
    tags: "home,new",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: 9014,
    name: "Matte Finish Makeup Palette",
    price: 749,
    originalPrice: 1499,
    discount: 50,
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&q=80&auto=format&fit=crop",
    rating: 4.6,
    reviewCount: 880,
    categoryId: 4,
    categoryName: "Beauty",
    brand: "MAYBELLINE",
    tags: "beauty,new",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: 9015,
    name: "Running Performance Jacket",
    price: 1599,
    originalPrice: 2999,
    discount: 47,
    imageUrl: "https://images.unsplash.com/photo-1526401281623-18a4ce85d95d?w=500&q=80&auto=format&fit=crop",
    rating: 4.4,
    reviewCount: 490,
    categoryId: 5,
    categoryName: "Sports",
    brand: "ACTIVE",
    tags: "sports,new",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: 9016,
    name: "Desk Audio Bluetooth Speaker",
    price: 1299,
    originalPrice: 2499,
    discount: 48,
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80&auto=format&fit=crop",
    rating: 4.3,
    reviewCount: 365,
    categoryId: 1,
    categoryName: "Electronics",
    brand: "SONIC",
    tags: "electronics,new",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
];

const BRANDS_BROWSE = [
  { img: "photo-1618354691373-d851c5c3a990", brand: "LEVI'S",     disc: "40–60% Off",  sub: "Refresh Your Wardrobe" },
  { img: "photo-1515886657613-9f3515b0c78f", brand: "VERO MODA", disc: "Min 50% Off",  sub: "New Season Styles" },
  { img: "photo-1558769132-cb1aea458c5e",    brand: "TOMMY",      disc: "Up to 70% Off", sub: "Global Classics" },
  { img: "photo-1469334031218-e382a71b716b", brand: "H&M",        disc: "Min 30% Off",  sub: "Fresh Collections" },
];

const WOW_GRID = [
  { img: "photo-1523381210434-271e8be1f52b", label: "ROADSTER", disc: "70% OFF" },
  { img: "photo-1556909114-f6e7ad7d3136",    label: "V-GUARD",  disc: "₹3,999" },
  { img: "photo-1542291026-7eec264c27ff",    label: "VANS",     disc: "50% OFF" },
  { img: "photo-1525966222134-fcfa99b8ae77", label: "NEW BALANCE", disc: "45% OFF" },
  { img: "photo-1515886657613-9f3515b0c78f", label: "VERO MODA", disc: "50% OFF" },
  { img: "photo-1529139574466-a303027c1d8b", label: "MANGO",    disc: "50% OFF" },
];

const CATEGORY_GRID = [
  { name: "Electronics",    from: "from-blue-600",    to: "to-cyan-400",    img: "photo-1498049794561-7780e7231661", id: 1 },
  { name: "Fashion",        from: "from-pink-500",    to: "to-rose-400",    img: "photo-1483985988355-763728e1935b", id: 2 },
  { name: "Mobiles",        from: "from-purple-600",  to: "to-violet-400",  img: "photo-1610945265064-0e34e5519bbf", id: 8 },
  { name: "Beauty",         from: "from-orange-400",  to: "to-amber-300",   img: "photo-1522335789203-aabd1fc54bc9", id: 4 },
  { name: "Home & Kitchen", from: "from-green-500",   to: "to-emerald-400", img: "photo-1555041469-a586c61ea9bc",  id: 3 },
  { name: "Sports",         from: "from-red-500",     to: "to-orange-400",  img: "photo-1526401281623-18a4ce85d95d", id: 5 },
  { name: "Footwear",       from: "from-indigo-500",  to: "to-blue-400",    img: "photo-1542291026-7eec264c27ff",  id: 7 },
  { name: "Books",          from: "from-teal-500",    to: "to-cyan-400",    img: "photo-1481627834876-b7833e8f5570", id: 6 },
];

const TRUST = [
  { icon: <Truck className="w-6 h-6" />,        title: "Free Delivery",    sub: "On orders above ₹499" },
  { icon: <RefreshCcw className="w-6 h-6" />,   title: "Easy Returns",     sub: "Within 30 days" },
  { icon: <ShieldCheck className="w-6 h-6" />,  title: "100% Genuine",     sub: "Assured products" },
  { icon: <CreditCard className="w-6 h-6" />,   title: "Secure Payments",  sub: "Multiple options" },
];

/* ─── SECTION HEADER ─── */
const SectionTitle = ({ title, className = "" }: { title: string; className?: string }) => {
  const words = title.split(" ");
  const accent = words.pop() ?? title;
  const lead = words.join(" ");

  return (
    <h2 className={`text-lg md:text-xl lg:text-2xl font-extrabold uppercase tracking-wide text-[#282C3F] ${className}`}>
      {lead ? `${lead} ` : ""}
      <span className="text-[#FF3F6C]">{accent}</span>
    </h2>
  );
};

const SectionHeader = ({ title, href = "/products", badge }: { title: string; href?: string; badge?: string }) => (
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-3">
      <SectionTitle title={title} />
      {badge && <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded border border-gray-200">{badge}</span>}
    </div>
    <Link href={href} className="flex items-center gap-0.5 text-xs md:text-sm font-bold text-[#FF3F6C] shrink-0 hover:underline">
      View All <ChevronRight className="w-3.5 h-3.5" />
    </Link>
  </div>
);

/* ─── DEAL CARD ─── */
const DealCard = ({ img, label, sub, brands }: { img: string; label: string; sub?: string; brands?: string }) => (
  <Link href="/products" className="relative overflow-hidden block bg-gray-100 aspect-[2/3] group">
    <img
      src={`https://images.unsplash.com/${img}?w=500&q=80&auto=format&fit=crop`}
      alt={label}
      onError={(e) => {
        e.currentTarget.src = FALLBACK_IMAGE;
      }}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex flex-col justify-end p-3 md:p-4">
      <div className="font-extrabold text-base md:text-lg lg:text-xl uppercase leading-tight text-white">{label}</div>
      {sub && <div className="text-xs text-white/80 mt-0.5">{sub}</div>}
      {brands && <div className="font-bold text-xs md:text-sm text-white mt-1 tracking-wide">{brands}</div>}
    </div>
  </Link>
);

const RIBBON_TOP = [
  "Flash Deals Live",
  "Extra 10% Off",
  "Free Delivery Above Rs. 499",
  "New Drops Every Hour",
  "Trend Wave Exclusive",
  "Wishlist Price Alerts",
];

const RIBBON_BOTTOM = [
  "Footwear Min. 50% Off",
  "Beauty Combos",
  "Weekend Steals",
  "Premium Brands",
  "Easy Returns",
  "Secure Checkout",
];

const OfferRibbons = ({ accent }: { accent: string }) => {
  const topItems = [...RIBBON_TOP, ...RIBBON_TOP];
  const bottomItems = [...RIBBON_BOTTOM, ...RIBBON_BOTTOM];

  return (
    <div
      className="relative overflow-hidden bg-[#080808] border-y border-white/10"
      style={{
        boxShadow: `inset 0 1px 0 ${accent}33, inset 0 -1px 0 ${accent}22`,
      }}
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background: `linear-gradient(90deg, #080808 0%, ${accent}26 22%, transparent 52%, ${accent}20 78%, #080808 100%)`,
        }}
      />
      <div className="relative py-1.5 md:py-2 space-y-1">
        <div className="flex min-w-max trend-wave-marquee-left">
          {topItems.map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-3 px-5 text-[10px] md:text-xs font-extrabold uppercase tracking-[0.22em] text-white/90 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
              {item}
            </span>
          ))}
        </div>
        <div className="flex min-w-max trend-wave-marquee-right">
          {bottomItems.map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-3 px-5 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-white/55 whitespace-nowrap">
              <span className="h-px w-8" style={{ background: `linear-gradient(90deg, transparent, ${accent})` }} />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const FullWidthImageRail = () => {
  return (
    <section className="relative bg-[#080808]">
      {FULL_WIDTH_SLIDES.map((slide, index) => (
        <Link
          key={slide.title}
          href="/products"
          className="group sticky top-16 block h-[calc(100svh-4rem)] min-h-[560px] overflow-hidden bg-[#080808]"
          style={{ zIndex: index + 1 }}
        >
          <img
            src={`https://images.unsplash.com/${slide.img}?w=1800&q=86&auto=format&fit=crop`}
            alt={slide.title}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/65 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/75 to-transparent" />

          <div className="relative z-10 flex h-full items-end">
            <div className="w-full px-4 pb-10 md:px-10 md:pb-14">
              {index === 0 && (
                <div className="mb-5 flex items-center justify-between gap-4">
                  <h2 className="text-lg md:text-xl lg:text-2xl font-extrabold uppercase tracking-wide text-white">
                    Style <span className="text-[#FF3F6C]">Stories</span>
                  </h2>
                  <span className="hidden sm:flex items-center gap-1 text-xs font-extrabold uppercase text-white/70">
                    Scroll to change <ChevronRight className="w-4 h-4 rotate-90" />
                  </span>
                </div>
              )}
              <div className="max-w-2xl">
                <div className="text-[10px] font-extrabold uppercase tracking-[0.35em] text-[#FF3F6C] mb-2">
                  Trend Wave / {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="text-4xl md:text-7xl font-black uppercase leading-none text-white">
                  {slide.title}
                </h3>
                <p className="text-sm md:text-lg text-white/75 mt-4">{slide.sub}</p>
                <div className="mt-6 inline-flex items-center gap-2 bg-white text-[#282C3F] px-5 py-3 rounded-sm text-xs font-extrabold uppercase">
                  Shop This Story <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
};

/* ═══════════════════════════════════════ */
export default function Home() {
  const { data: categories } = useListCategories();
  const { data: featuredProducts, isLoading: loadingFeatured } = useGetFeaturedProducts();
  const { data: newArrivals, isLoading: loadingNew } = useGetNewArrivals();
  const featuredProductList = Array.isArray(featuredProducts) ? featuredProducts : [];
  const newArrivalList = Array.isArray(newArrivals) ? newArrivals : [];
  const trendingProducts = featuredProductList.length > 0 ? featuredProductList : FALLBACK_FEATURED_PRODUCTS;
  const arrivalProducts = newArrivalList.length > 0 ? newArrivalList : FALLBACK_NEW_ARRIVALS;

  const [timeLeft, setTimeLeft] = useState({ h: 2, m: 45, s: 30 });
  const [activeTab, setActiveTab] = useState("FOR YOU");
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const heroTheme = HERO_SLIDES[heroSlideIndex];

  /* countdown */
  useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft((p) => {
        let { h, m, s } = p;
        if (s > 0) return { h, m, s: s - 1 };
        if (m > 0) return { h, m: m - 1, s: 59 };
        if (h > 0) return { h: h - 1, m: 59, s: 59 };
        return { h: 2, m: 45, s: 30 };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className="flex flex-col bg-white">

      {/* ══ S1: HERO COLLAGE SLIDER ══ */}
      <HeroSlider onSlideChange={setHeroSlideIndex} />

      {/* ══ S1B: MOVING OFFER RIBBONS ══ */}
      <OfferRibbons accent={heroTheme.accent} />

      {/* ══ S2: DARK CATEGORY STRIP ══ */}
      <div
        className="relative overflow-hidden py-5 md:py-8"
        style={{
          background:
            `radial-gradient(circle at 16% 0%, ${heroTheme.accent}36 0%, ${heroTheme.accent}12 24%, transparent 43%), radial-gradient(circle at 84% 100%, ${heroTheme.accent}2e 0%, ${heroTheme.accent}10 26%, transparent 48%), linear-gradient(180deg, #090909 0%, #050505 48%, #0c0709 100%)`,
          transition: "background 500ms ease",
        }}
      >
        <div
          className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
          style={{
            background: `linear-gradient(to top, ${heroTheme.accent}24, ${heroTheme.accent}10, transparent)`,
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-px pointer-events-none"
          style={{ background: `linear-gradient(90deg, transparent, ${heroTheme.accent}, ${heroTheme.accent}99, transparent)` }}
        />
        {/* filter chips */}
        <div className={`${W} relative z-10 mb-5 md:mb-7`}>
          <div className="overflow-x-auto hide-scrollbar">
            <div className="flex gap-2 min-w-max">
              {["FOR YOU", "MEGA PRICE DROP", "SUMMER STAPLES", "WHAT'S NEW", "MIN 60% OFF", "NEW ARRIVALS", "TOP BRANDS"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="relative px-4 py-1.5 text-[11px] font-extrabold whitespace-nowrap rounded-full border transition-all duration-200"
                  style={activeTab === tab
                    ? { background: heroTheme.accent, color: "#fff", borderColor: heroTheme.accent }
                    : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.68)", borderColor: "rgba(255,255,255,0.14)" }
                  }
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* category cards */}
        <div className={`${W} relative z-10`}>
          <div className="overflow-x-auto hide-scrollbar">
            <div className="flex gap-3 md:gap-4 min-w-max md:min-w-0 md:grid md:grid-cols-8">
              {CAT_ICONS.map((c, i) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={c.name === "View All" ? "/categories" : `/products?categoryId=${c.id}`}
                    className="flex flex-col items-center gap-2.5 group w-[72px] md:w-auto"
                  >
                    {/* image ring */}
                    <div
                      className="relative rounded-full overflow-hidden transition-all duration-300 group-hover:scale-105"
                      style={{
                        width: "clamp(60px, 8vw, 80px)",
                        height: "clamp(60px, 8vw, 80px)",
                        background: c.name === "View All"
                          ? "linear-gradient(135deg, #FF3F6C, #8F1230 58%, #080808)"
                          : `linear-gradient(135deg, ${c.from}, ${c.to})`,
                        boxShadow: c.name === "View All"
                          ? "0 0 0 2px rgba(255,255,255,0.08), 0 12px 28px rgba(255,63,108,0.28)"
                          : `0 0 0 2px rgba(255,255,255,0.06), 0 0 20px ${c.accent}00`,
                      }}
                    >
                      {c.name === "View All" ? (
                        <div className="absolute inset-0 flex items-center justify-center text-white">
                          <ChevronRight className="w-8 h-8 drop-shadow-lg group-hover:translate-x-1 transition-transform" />
                        </div>
                      ) : (
                        <>
                          <div
                            className="absolute inset-0 rounded-full transition-all duration-300 group-hover:opacity-100 opacity-0 z-10 pointer-events-none"
                            style={{ boxShadow: `inset 0 0 0 2.5px ${c.accent}` }}
                          />
                          <img
                            src={`https://images.unsplash.com/${c.img}?w=200&q=80&auto=format&fit=crop`}
                            alt={c.name}
                            onError={(e) => {
                              e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                          />
                        </>
                      )}
                      {/* radial glow at bottom */}
                      <div
                        className="absolute bottom-0 inset-x-0 h-1/2 opacity-60"
                        style={{ background: `radial-gradient(ellipse at bottom, ${c.accent}55 0%, transparent 70%)` }}
                      />
                    </div>
                    {/* label */}
                    <span
                      className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-center leading-tight transition-colors duration-200"
                      style={{ color: "rgba(255,255,255,0.68)" }}
                    >
                      <span className="group-hover:text-white transition-colors duration-200 block" style={{ color: "inherit" }}>
                        {c.name}
                      </span>
                    </span>
                    {/* accent dot */}
                    <div
                      className="w-1 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 -mt-1.5"
                      style={{ background: c.accent }}
                    />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* subtle separator from dark → white */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />


      {/* ══ S3: CRAZY DEALS ══ */}
      <div className="bg-white py-6 md:py-8">
        <div className={W}>
          <div className="flex items-center justify-between mb-4">
            <SectionTitle title="Crazy Deals" />
            <Link
              href="/products"
              className="flex items-center gap-2 bg-[#FFF0F3] text-[#FF3F6C] border border-[#FF3F6C]/20 px-3 py-2 rounded-full text-xs md:text-sm font-extrabold uppercase shadow-[0_8px_24px_rgba(255,63,108,0.16)] hover:bg-[#FF3F6C] hover:text-white transition-colors"
            >
              <Flame className="w-4 h-4 fill-current" />
              Hot Deals
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2 md:gap-3">
            {CRAZY_DEALS.map((d, i) => (
              <DealCard key={i} {...d} />
            ))}
          </div>
        </div>
      </div>

      {DIVIDER}

      {/* ══ S3B: FULL-WIDTH IMAGE SLIDER ══ */}
      <FullWidthImageRail />

      {DIVIDER}

      {/* ══ S4: DEAL OF THE DAY ══ */}
      <div className="bg-white pt-6 pb-5 md:pt-8 md:pb-6">
        <div className={W}>
          <div className="flex items-center justify-between mb-4">
            <SectionTitle title="Deal of the Day" />
            <div className="flex items-center gap-2">
              <span className="text-xs md:text-sm text-[#696B79] font-medium hidden sm:block">Ends in</span>
              <div className="flex items-center gap-1 bg-[#282C3F] text-white px-3 py-1.5 rounded">
                <span className="font-mono font-bold text-sm md:text-base">{pad(timeLeft.h)}</span>
                <span className="font-bold opacity-60">:</span>
                <span className="font-mono font-bold text-sm md:text-base">{pad(timeLeft.m)}</span>
                <span className="font-bold opacity-60">:</span>
                <span className="font-mono font-bold text-sm md:text-base">{pad(timeLeft.s)}</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3">
            {DEAL_OF_DAY.map((d, i) => (
              <Link key={i} href="/products" className="relative overflow-hidden block bg-gray-100 aspect-[2/3] group shadow-sm hover:shadow-lg transition-shadow duration-300">
                <img
                  src={`https://images.unsplash.com/${d.img}?w=400&q=80&auto=format&fit=crop`}
                  alt={d.brand}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 px-2 pt-3 pb-2 text-center bg-gradient-to-t from-[#18040A] via-[#8F1230]/95 to-[#FF3F6C]/80">
                  <div className="absolute inset-x-4 top-1 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                  <div className="text-[10px] md:text-xs font-extrabold uppercase text-white tracking-wide leading-tight">{d.brand}</div>
                  <div className="text-[10px] md:text-xs font-extrabold text-white/90 leading-tight">{d.disc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {DIVIDER}

      {/* ══ S5: BRANDS TO BROWSE ══ */}
      <div className="bg-white py-6 md:py-8">
        <div className={W}>
          <SectionHeader title="Brands to Browse" badge="AD" />
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
            {BRANDS_BROWSE.map((b, i) => (
              <Link key={i} href="/products" className="flex flex-col group">
                <div className="relative overflow-hidden bg-gray-100 aspect-[2/3]">
                    <img
                      src={`https://images.unsplash.com/${b.img}?w=500&q=80&auto=format&fit=crop`}
                      alt={b.brand}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  <div className="absolute bottom-0 left-0 bg-white/95 px-2.5 py-1 border-t border-r border-[#FF3F6C]">
                    <span className="text-xs font-bold text-[#FF3F6C]">{b.disc}</span>
                  </div>
                </div>
                <div className="pt-2 pb-1 text-center">
                  <div className="font-extrabold text-sm md:text-base tracking-widest text-[#282C3F]">{b.brand}</div>
                  <div className="text-xs text-[#696B79]">{b.sub}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {DIVIDER}

      {/* ══ S6: TRENDING NOW ══ */}
      <div className="bg-white py-6 md:py-8">
        <div className={W}>
          <SectionHeader title="Trending Now" />
          {loadingFeatured ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="aspect-[2/3] bg-gray-100 animate-pulse rounded" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3">
              {trendingProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {DIVIDER}

      {/* ══ S7: WOW-WORTHY DEALS ══ */}
      <div className="bg-white py-6 md:py-8">
        <div className={W}>
          {/* Banner */}
          <div className="bg-gradient-to-r from-[#FFF0F3] via-white to-[#FFE8EE] border border-[#FF3F6C]/20 rounded-sm p-5 md:p-8 text-center mb-4 md:mb-6">
            <h2 className="text-xl md:text-3xl lg:text-4xl font-extrabold italic uppercase tracking-wide text-[#282C3F]">
              WOW-WORTHY <span className="text-[#FF3F6C]">DEALS</span>
            </h2>
            <p className="text-[#696B79] text-sm md:text-base font-semibold mt-1">Prices That Pack A Punch
              <ChevronRight className="w-4 h-4 inline-block" />
            </p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3">
            {WOW_GRID.map((d, i) => (
              <Link key={i} href="/products" className="relative overflow-hidden block bg-gray-100 aspect-[2/3] group">
                <img
                  src={`https://images.unsplash.com/${d.img}?w=400&q=80&auto=format&fit=crop`}
                  alt={d.label}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-white/95 py-1.5 px-2 text-center border-t border-gray-100">
                  <div className="text-[10px] md:text-xs font-extrabold uppercase text-[#282C3F]">{d.label}</div>
                  <div className="text-[10px] md:text-xs font-bold text-[#FF3F6C]">{d.disc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {DIVIDER}

      {/* ══ S8: NEW ARRIVALS ══ */}
      <div className="bg-white py-6 md:py-8">
        <div className={W}>
          <SectionHeader title="New Arrivals" />
          {loadingNew ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="aspect-[2/3] bg-gray-100 animate-pulse rounded" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3">
              {arrivalProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {DIVIDER}

      {/* ══ S9: SHOP BY CATEGORY ══ */}
      <div className="bg-white py-6 md:py-8">
        <div className={W}>
          <SectionHeader title="Shop by Category" href="/categories" />
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-3 md:gap-4">
            {CATEGORY_GRID.map((c) => (
              <Link key={c.name} href={`/products?categoryId=${c.id}`}
                className={`relative overflow-hidden aspect-video md:aspect-[4/3] bg-gradient-to-br ${c.from} ${c.to} rounded-sm group`}
              >
                <img
                  src={`https://images.unsplash.com/${c.img}?w=600&q=75&auto=format&fit=crop`}
                  alt={c.name}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                />
                <div className="relative h-full flex flex-col justify-end p-3 md:p-5">
                  <h3 className="font-extrabold text-white text-sm md:text-lg lg:text-xl uppercase leading-tight">{c.name}</h3>
                  <span className="text-white/80 text-xs md:text-sm font-semibold mt-0.5 flex items-center gap-1">
                    Shop Now <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {DIVIDER}

      {/* ══ S10: BRANDS IN SPOTLIGHT — dark editorial ══ */}
      <div className="bg-[#080808] py-8 md:py-14">
        <div className={W}>

          {/* header */}
          <div className="flex items-end justify-between mb-6 md:mb-10">
            <div>
              <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#FF3F6C] mb-1.5">Featured · Sponsored</p>
              <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white leading-none">
                Brands in <span style={{ WebkitTextStroke: "1px #FF3F6C", color: "transparent" }}>Spotlight</span>
              </h2>
            </div>
            <Link href="/products"
              className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors border border-white/10 hover:border-white/30 px-4 py-2 rounded-full"
            >
              All Brands <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* bento grid */}
          <div className="grid grid-cols-2 md:grid-cols-12 grid-rows-[auto] gap-2 md:gap-3">

            {/* card 1 — tall hero (spans 2 rows on md) */}
            {[
              { img: "photo-1483985988355-763728e1935b", brand: "H&M", disc: "Min 30% Off", sub: "Fresh Collections", accent: "#FF3F6C",  col: "md:col-span-5 md:row-span-2", aspect: "aspect-[3/4] md:aspect-auto md:h-full" },
              { img: "photo-1558769132-cb1aea458c5e",    brand: "INDDUS", disc: "Min. 50% Off", sub: "Timeless Ethnic Styles", accent: "#A78BFA", col: "md:col-span-4 md:row-span-1", aspect: "aspect-[4/3]" },
              { img: "photo-1515886657613-9f3515b0c78f", brand: "VERO MODA", disc: "Min 50% Off", sub: "New Season Styles", accent: "#60A5FA", col: "md:col-span-3 md:row-span-1", aspect: "aspect-[4/3]" },
              { img: "photo-1618354691373-d851c5c3a990", brand: "LEVI'S",  disc: "40–60% Off",  sub: "Refresh Your Wardrobe", accent: "#F59E0B", col: "md:col-span-4 md:row-span-1", aspect: "aspect-[4/3]" },
              { img: "photo-1469334031218-e382a71b716b", brand: "TOMMY",   disc: "Up to 70% Off", sub: "Global Classics", accent: "#34D399", col: "md:col-span-3 md:row-span-1", aspect: "aspect-[4/3]" },
            ].map((b, i) => (
              <motion.div
                key={b.brand}
                className={`${b.col} overflow-hidden rounded-lg relative group cursor-pointer ${b.aspect}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ minHeight: i === 0 ? undefined : undefined }}
              >
                <Link href="/products" className="absolute inset-0 block">
                  {/* image */}
                  <img
                    src={`https://images.unsplash.com/${b.img}?w=800&q=85&auto=format&fit=crop`}
                    alt={b.brand}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* dark scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                  {/* accent corner glow */}
                  <div
                    className="absolute top-0 left-0 w-32 h-32 opacity-20 pointer-events-none"
                    style={{ background: `radial-gradient(circle at top left, ${b.accent}, transparent 70%)` }}
                  />

                  {/* content */}
                  <div className="absolute inset-x-0 bottom-0 p-3 md:p-5">
                    {/* offer pill */}
                    <div
                      className="inline-block text-[9px] md:text-[11px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full mb-2"
                      style={{ background: `${b.accent}22`, color: b.accent, border: `1px solid ${b.accent}44` }}
                    >
                      {b.disc}
                    </div>
                    <div className="font-black uppercase text-white text-base md:text-xl lg:text-2xl tracking-wide leading-none mb-0.5">
                      {b.brand}
                    </div>
                    <div className="text-white/50 text-[10px] md:text-xs font-medium">{b.sub}</div>

                    {/* cta arrow */}
                    <div
                      className="mt-2 md:mt-3 flex items-center gap-1 text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                      style={{ color: b.accent }}
                    >
                      Shop Now <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      {/* ══ TRUST STRIP ══ */}
      <div className="bg-[#0F0F0F] border-t border-white/5 py-5 md:py-6">
        <div className={W}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-xl overflow-hidden">
            {TRUST.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.45 }}
                className="flex items-center gap-3 p-4 md:p-5 bg-[#111]"
              >
                <div className="text-[#FF3F6C] shrink-0">{t.icon}</div>
                <div>
                  <div className="font-bold text-sm text-white">{t.title}</div>
                  <div className="text-[11px] text-white/40">{t.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="h-6 bg-[#080808]" />
    </div>
  );
}
