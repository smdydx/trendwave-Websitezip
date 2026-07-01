import React, { useState } from "react";
import { Link } from "wouter";
import { useListCategories } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronRight, Search } from "lucide-react";

const CATEGORY_META: Record<string, { gradient: string; img: string; subcategories: string[] }> = {
  Electronics: {
    gradient: "from-blue-600 to-cyan-400",
    img: "photo-1498049794561-7780e7231661",
    subcategories: ["Laptops", "Cameras", "Headphones", "Speakers", "Smart Watches", "Gaming"],
  },
  Fashion: {
    gradient: "from-pink-500 to-rose-400",
    img: "photo-1483985988355-763728e1935b",
    subcategories: ["Men's Wear", "Women's Wear", "Kids", "Ethnic Wear", "Western Wear", "Activewear"],
  },
  "Home & Kitchen": {
    gradient: "from-green-500 to-emerald-400",
    img: "photo-1555041469-a586c61ea9bc",
    subcategories: ["Bedding", "Kitchen", "Décor", "Furniture", "Lighting", "Bath"],
  },
  Beauty: {
    gradient: "from-orange-400 to-amber-300",
    img: "photo-1522335789203-aabd1fc54bc9",
    subcategories: ["Skincare", "Makeup", "Hair Care", "Fragrances", "Men's Grooming", "Nail Care"],
  },
  Sports: {
    gradient: "from-red-500 to-orange-400",
    img: "photo-1526401281623-18a4ce85d95d",
    subcategories: ["Cricket", "Football", "Running", "Yoga", "Badminton", "Swimming"],
  },
  Books: {
    gradient: "from-teal-500 to-cyan-400",
    img: "photo-1481627834876-b7833e8f5570",
    subcategories: ["Fiction", "Non-Fiction", "Academic", "Children", "Comics", "Self-Help"],
  },
  Footwear: {
    gradient: "from-indigo-500 to-blue-400",
    img: "photo-1542291026-7eec264c27ff",
    subcategories: ["Sneakers", "Formal", "Sandals", "Heels", "Sports Shoes", "Boots"],
  },
  Mobiles: {
    gradient: "from-purple-600 to-violet-400",
    img: "photo-1610945265064-0e34e5519bbf",
    subcategories: ["Smartphones", "Tablets", "Cases & Covers", "Chargers", "Earphones", "Power Banks"],
  },
};

export default function Categories() {
  const { data: categories, isLoading } = useListCategories();
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [searchQ, setSearchQ] = useState("");

  const categoryList = Array.isArray(categories) ? categories : [];
  const filtered = categoryList.filter((c) =>
    c.name.toLowerCase().includes(searchQ.toLowerCase())
  );

  return (
    <div className="bg-[#F5F5F6] min-h-[100dvh]">

      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-6 md:py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-[#282C3F] uppercase tracking-wide">All Categories</h1>
              <p className="text-sm text-[#696B79] mt-1">Explore everything we have to offer</p>
            </div>
            {/* Search bar */}
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#696B79]" />
              <input
                type="text"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Search categories..."
                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-sm bg-[#F5F5F6] focus:bg-white focus:border-[#282C3F] outline-none text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-6 md:py-10">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-sm overflow-hidden">
                <Skeleton className="w-full aspect-video" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {filtered.map((cat) => {
              const meta = CATEGORY_META[cat.name] || {
                gradient: "from-gray-500 to-gray-400",
                img: "photo-1493723843671-1d655e66ac1c",
                subcategories: ["Explore All"],
              };
              const isHovered = hoveredId === cat.id;

              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer group"
                  onMouseEnter={() => setHoveredId(cat.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Category banner image */}
                  <Link href={`/products?categoryId=${cat.id}`}>
                    <div className={`relative overflow-hidden aspect-video bg-gradient-to-br ${meta.gradient}`}>
                      <img
                        src={`https://images.unsplash.com/${meta.img}?w=600&q=75&auto=format&fit=crop`}
                        alt={cat.name}
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80&auto=format&fit=crop";
                        }}
                        className="w-full h-full object-cover opacity-40 group-hover:opacity-50 group-hover:scale-110 transition-all duration-500"
                      />
                      <div className="absolute inset-0 flex flex-col justify-end p-4">
                        <h2 className="font-extrabold text-white text-base md:text-lg lg:text-xl uppercase leading-tight">{cat.name}</h2>
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-white/80 text-xs font-semibold">{cat.productCount} Products</span>
                          <ChevronRight className="w-3.5 h-3.5 text-white/80" />
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* Subcategories */}
                  <div className="p-3 md:p-4">
                    <div className={`grid grid-cols-2 gap-1.5 transition-all duration-300 ${isHovered ? "opacity-100 max-h-40" : "opacity-70 max-h-40"}`}>
                      {meta.subcategories.slice(0, 6).map((sub) => (
                        <Link
                          key={sub}
                          href={`/products?categoryId=${cat.id}`}
                          className="text-xs text-[#282C3F] hover:text-[#FF3F6C] font-medium py-1 px-2 bg-[#F5F5F6] rounded-sm hover:bg-[#FFF0F3] transition-colors truncate"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                    <Link
                      href={`/products?categoryId=${cat.id}`}
                      className="mt-3 flex items-center justify-center gap-1 text-xs font-extrabold text-[#FF3F6C] hover:underline uppercase tracking-wide"
                    >
                      View All <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
