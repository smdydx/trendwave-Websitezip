import React, { useState } from "react";
import { Link } from "wouter";
import {
  useListProducts,
  getListProductsQueryKey,
  useListCategories,
} from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocation } from "wouter";
import { ChevronDown, ArrowUpDown, Filter, Grid as GridIcon, Search, SlidersHorizontal, ChevronRight, X } from "lucide-react";
import { demoProducts } from "@/lib/demo-store";

const SORT_OPTIONS = [
  { label: "Recommended", value: null },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Newest First", value: "newest" },
  { label: "Top Rated", value: "rating" },
];

const PRICE_RANGES = [
  { label: "Under ₹499", min: 0, max: 499 },
  { label: "₹500 – ₹999", min: 500, max: 999 },
  { label: "₹1,000 – ₹4,999", min: 1000, max: 4999 },
  { label: "₹5,000 – ₹9,999", min: 5000, max: 9999 },
  { label: "Above ₹10,000", min: 10000, max: null },
];

export default function Products() {
  const searchParams = new URLSearchParams(window.location.search);
  const initialCategoryId = searchParams.get("categoryId") ? parseInt(searchParams.get("categoryId")!) : null;
  const initialSearch = searchParams.get("search") || null;

  const [categoryId, setCategoryId] = useState<number | null>(initialCategoryId);
  const [search] = useState<string | null>(initialSearch);
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [mobileSortOpen, setMobileSortOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [gridCols, setGridCols] = useState<2 | 1>(2);

  const { data: categories } = useListCategories();
  const { data: products, isLoading } = useListProducts(
    { categoryId, search, sortBy },
    { query: { queryKey: getListProductsQueryKey({ categoryId, search, sortBy }) } }
  );

  const categoryList = Array.isArray(categories) ? categories : [];
  const apiProducts = Array.isArray(products) ? products : [];
  const productList = (apiProducts.length > 0 ? apiProducts : demoProducts).filter((product) => {
    const matchesCategory = categoryId === null || product.categoryId === categoryId;
    const needle = search?.toLowerCase().trim();
    const matchesSearch =
      !needle ||
      product.name.toLowerCase().includes(needle) ||
      product.brand?.toLowerCase().includes(needle) ||
      product.categoryName?.toLowerCase().includes(needle);
    return matchesCategory && matchesSearch;
  });
  const currentCategory = categoryList.find((c) => c.id === categoryId);
  const breadcrumb = search
    ? `Search: "${search}"`
    : currentCategory?.name || "All Products";

  return (
    <div className="flex flex-col bg-[#F5F5F6] min-h-[100dvh]">
      {/* Breadcrumb — Desktop */}
      <div className="hidden md:flex items-center gap-1 px-6 lg:px-10 py-3 bg-white border-b text-xs text-[#696B79] max-w-screen-2xl mx-auto w-full">
        <Link href="/" className="hover:text-[#FF3F6C] transition-colors">Home</Link>
        <ChevronRight className="w-3 h-3 shrink-0" />
        <span className="font-semibold text-[#282C3F]">{breadcrumb}</span>
        <span className="ml-2 text-[#696B79]">— {productList.length} items</span>
      </div>

      {/* Mobile: category tabs */}
      <div className="md:hidden flex items-center px-3 py-2 bg-white border-b overflow-x-auto hide-scrollbar text-xs font-bold text-[#696B79] uppercase tracking-wider gap-1">
        <button
          className={`shrink-0 px-3 py-1.5 rounded-full whitespace-nowrap ${categoryId === null ? "bg-[#282C3F] text-white" : "bg-gray-100"}`}
          onClick={() => setCategoryId(null)}
        >ALL</button>
        {categoryList.slice(0, 6).map((cat) => (
          <button
            key={cat.id}
            className={`shrink-0 px-3 py-1.5 rounded-full whitespace-nowrap ${categoryId === cat.id ? "bg-[#282C3F] text-white" : "bg-gray-100"}`}
            onClick={() => setCategoryId(cat.id)}
          >{cat.name}</button>
        ))}
        <button className="ml-auto shrink-0" onClick={() => setGridCols(gridCols === 2 ? 1 : 2)}>
          <GridIcon className="w-4 h-4 text-[#282C3F]" />
        </button>
      </div>

      {/* Filter/Sort bar */}
      <div className="flex items-center px-3 md:px-6 lg:px-10 py-2.5 bg-white border-b overflow-x-auto hide-scrollbar gap-2 max-w-screen-2xl md:mx-auto w-full">
        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar flex-1">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.label}
              onClick={() => setSortBy(opt.value)}
              className={`shrink-0 text-xs font-bold px-3 py-1.5 rounded-full border transition-colors ${
                sortBy === opt.value
                  ? "bg-[#282C3F] text-white border-[#282C3F]"
                  : "border-gray-300 text-[#282C3F] hover:border-[#282C3F]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <button
          className="md:hidden shrink-0 flex items-center gap-1 border border-gray-300 rounded-full px-3 py-1.5 text-xs font-bold text-[#282C3F]"
          onClick={() => setMobileFilterOpen(true)}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
        </button>
      </div>

      {/* Main area */}
      <div className="flex-1 flex max-w-screen-2xl mx-auto w-full">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-56 lg:w-64 shrink-0 bg-white border-r self-start sticky top-[120px]">
          <div className="p-5 border-b flex items-center justify-between">
            <h2 className="font-extrabold text-sm uppercase tracking-wider text-[#282C3F]">Filters</h2>
            {categoryId !== null && (
              <button onClick={() => setCategoryId(null)} className="text-xs text-[#FF3F6C] font-bold hover:underline">Clear All</button>
            )}
          </div>

          {/* Categories */}
          <div className="p-5 border-b">
            <h3 className="font-bold text-xs uppercase tracking-widest mb-3 text-[#282C3F]">Categories</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="radio" name="category" checked={categoryId === null} onChange={() => setCategoryId(null)} className="accent-[#FF3F6C] w-3.5 h-3.5" />
                <span className="text-sm text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors">All Categories</span>
              </label>
              {categoryList.map((cat) => (
                <label key={cat.id} className="flex items-center gap-2 cursor-pointer group">
                  <input type="radio" name="category" checked={categoryId === cat.id} onChange={() => setCategoryId(cat.id)} className="accent-[#FF3F6C] w-3.5 h-3.5" />
                  <span className="text-sm text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors flex-1">{cat.name}</span>
                  <span className="text-xs text-[#696B79]">({cat.productCount})</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="p-5 border-b">
            <h3 className="font-bold text-xs uppercase tracking-widest mb-3 text-[#282C3F]">Price Range</h3>
            <div className="space-y-2">
              {PRICE_RANGES.map((r) => (
                <label key={r.label} className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="accent-[#FF3F6C] w-3.5 h-3.5" />
                  <span className="text-sm text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors">{r.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating filter */}
          <div className="p-5">
            <h3 className="font-bold text-xs uppercase tracking-widest mb-3 text-[#282C3F]">Rating</h3>
            <div className="space-y-2">
              {[4, 3, 2].map((r) => (
                <label key={r} className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="accent-[#FF3F6C] w-3.5 h-3.5" />
                  <span className="text-sm text-[#282C3F] group-hover:text-[#FF3F6C] transition-colors">{r}★ & above</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1 min-w-0 p-2 md:p-4 lg:p-6">
          {isLoading ? (
            <div className={`grid gap-2 md:gap-4 ${gridCols === 1 ? "grid-cols-1" : "grid-cols-2"} md:grid-cols-3 lg:grid-cols-4`}>
              {Array(8).fill(0).map((_, i) => (
                <div key={i} className="bg-white">
                  <Skeleton className="w-full aspect-[3/4]" />
                  <div className="p-2 space-y-2">
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : productList.length > 0 ? (
            <div className={`grid gap-[1px] md:gap-3 lg:gap-4 ${gridCols === 1 ? "grid-cols-1" : "grid-cols-2"} md:grid-cols-3 lg:grid-cols-4 bg-gray-200 md:bg-transparent`}>
              {productList.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center bg-white rounded-sm h-full min-h-[50vh]">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <Search className="w-10 h-10 text-[#696B79]" />
              </div>
              <h2 className="text-xl font-bold text-[#282C3F] mb-2">We couldn't find any matches!</h2>
              <p className="text-[#696B79] text-sm max-w-sm mb-6 px-4">Please check the spelling or try searching for something else</p>
              <button
                onClick={() => setCategoryId(null)}
                className="border border-[#FF3F6C] text-[#FF3F6C] font-bold px-8 py-3 rounded text-sm hover:bg-[#FF3F6C] hover:text-white transition-colors"
              >
                CLEAR FILTERS
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/50" onClick={() => setMobileFilterOpen(false)}>
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b">
              <h2 className="font-extrabold text-base uppercase tracking-wide">Filters</h2>
              <button onClick={() => setMobileFilterOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <div className="p-5 border-b">
                <h3 className="font-bold text-xs uppercase tracking-widest mb-3">Categories</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="m-cat" checked={categoryId === null} onChange={() => setCategoryId(null)} className="accent-[#FF3F6C]" />
                    <span className="text-sm">All Categories</span>
                  </label>
                  {categoryList.map((cat) => (
                    <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="m-cat" checked={categoryId === cat.id} onChange={() => setCategoryId(cat.id)} className="accent-[#FF3F6C]" />
                      <span className="text-sm">{cat.name} ({cat.productCount})</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-xs uppercase tracking-widest mb-3">Price Range</h3>
                <div className="space-y-2">
                  {PRICE_RANGES.map((r) => (
                    <label key={r.label} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="accent-[#FF3F6C]" />
                      <span className="text-sm">{r.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-4 border-t">
              <button
                className="w-full bg-[#FF3F6C] text-white font-bold py-3 rounded text-sm"
                onClick={() => setMobileFilterOpen(false)}
              >
                APPLY FILTERS
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
