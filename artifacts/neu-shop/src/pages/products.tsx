import React, { useState } from "react";
import { Link } from "wouter";
import { 
  useListProducts, 
  getListProductsQueryKey,
  useListCategories
} from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocation } from "wouter";
import { ChevronDown, ArrowUpDown, Filter, Grid as GridIcon, Search } from "lucide-react";

export default function Products() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const initialCategoryId = searchParams.get("categoryId") ? parseInt(searchParams.get("categoryId")!) : null;
  const initialSearch = searchParams.get("search") || null;

  const [categoryId, setCategoryId] = useState<number | null>(initialCategoryId);
  const [search, setSearch] = useState<string | null>(initialSearch);
  const [sortBy, setSortBy] = useState<string | null>(null);

  const { data: categories } = useListCategories();
  const { data: products, isLoading } = useListProducts(
    { categoryId, search, sortBy },
    { query: { queryKey: getListProductsQueryKey({ categoryId, search, sortBy }) } }
  );

  return (
    <div className="flex flex-col bg-white min-h-[100dvh]">
      {/* Search Header Info (hidden on mobile since navbar handles it, visible on desktop) */}
      <div className="hidden md:flex items-center justify-between px-4 py-4 border-b">
        <div>
          <span className="text-sm font-medium text-[#282C3F]">Home / Clothing / </span>
          <span className="font-bold text-sm">
            {search ? `Search results for "${search}"` : 
             categoryId ? categories?.find(c => c.id === categoryId)?.name || 'Products' : 
             'All Products'}
          </span>
          <span className="text-sm text-[#696B79] ml-2">- {products?.length || 0} items</span>
        </div>
      </div>

      {/* Categories Tabs - Mobile */}
      <div className="md:hidden flex items-center px-4 py-2 border-b overflow-x-auto hide-scrollbar text-sm font-bold text-[#696B79] uppercase tracking-wider">
        <div 
          className={`shrink-0 mr-6 py-1 ${categoryId === null ? 'text-[#FF3F6C] border-b-2 border-[#FF3F6C]' : ''}`}
          onClick={() => setCategoryId(null)}
        >
          ALL
        </div>
        <div className="shrink-0 mr-6 py-1">MEN</div>
        <div className="shrink-0 mr-6 py-1">WOMEN</div>
        <div className="shrink-0 mr-6 py-1">KIDS</div>
        <div className="shrink-0 ml-auto pl-4 border-l">
          <GridIcon className="w-5 h-5 text-[#282C3F]" />
        </div>
      </div>

      {/* Filters Pills Row */}
      <div className="flex items-center px-3 py-3 border-b overflow-x-auto hide-scrollbar gap-2">
        <button className="shrink-0 flex items-center justify-center gap-1 border border-gray-300 rounded-full px-3 py-1 text-xs font-bold text-[#282C3F]">
          Gender <ChevronDown className="w-3 h-3 text-[#696B79]" />
        </button>
        <button className="shrink-0 flex items-center justify-center gap-1 border border-gray-300 rounded-full px-3 py-1 text-xs font-bold text-[#282C3F]">
          Categories <ChevronDown className="w-3 h-3 text-[#696B79]" />
        </button>
        <button className="shrink-0 flex items-center justify-center gap-1 border border-gray-300 rounded-full px-3 py-1 text-xs font-bold text-[#282C3F]">
          <ArrowUpDown className="w-3 h-3 text-[#696B79]" /> Sort
        </button>
        <button className="shrink-0 flex items-center justify-center border border-gray-300 rounded-full px-3 py-1 text-xs font-bold text-[#282C3F]">
          Under ₹499
        </button>
        <button className="shrink-0 flex items-center justify-center gap-1 border border-gray-300 rounded-full px-3 py-1 text-xs font-bold text-[#282C3F]">
          Filter <Filter className="w-3 h-3 text-[#696B79]" />
        </button>
      </div>

      <div className="flex-1 md:flex">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block w-64 shrink-0 border-r p-6">
          <h2 className="font-bold text-sm uppercase tracking-wider mb-6">Filters</h2>
          
          <div className="mb-6">
            <h3 className="font-bold text-sm mb-3">CATEGORIES</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="category" 
                  checked={categoryId === null}
                  onChange={() => setCategoryId(null)}
                  className="accent-[#FF3F6C]"
                />
                <span className="text-sm text-[#282C3F]">All Categories</span>
              </label>
              {categories?.map((cat) => (
                <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="category"
                    checked={categoryId === cat.id}
                    onChange={() => setCategoryId(cat.id)}
                    className="accent-[#FF3F6C]"
                  />
                  <span className="text-sm text-[#282C3F]">{cat.name} <span className="text-[#696B79] text-xs">({cat.productCount})</span></span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1 bg-[#f5f5f6]">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0.5 md:gap-4 md:p-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex flex-col bg-white p-2 h-[350px]">
                  <Skeleton className="w-full aspect-[3/4] rounded-sm mb-2" />
                  <Skeleton className="w-2/3 h-4 mb-1" />
                  <Skeleton className="w-full h-3 mb-2" />
                  <Skeleton className="w-1/2 h-4 mt-auto" />
                </div>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[1px] md:gap-4 md:p-4 bg-gray-200 md:bg-transparent">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-white h-full">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <Search className="w-10 h-10 text-[#696B79]" />
              </div>
              <h2 className="text-xl font-bold text-[#282C3F] mb-2">We couldn't find any matches!</h2>
              <p className="text-[#696B79] text-sm max-w-md mb-6 px-4">
                Please check the spelling or try searching for something else
              </p>
              <button 
                onClick={() => {
                  setCategoryId(null);
                  setSearch(null);
                }}
                className="border border-[#FF3F6C] text-[#FF3F6C] font-bold px-8 py-3 rounded text-sm hover:bg-[#FF3F6C] hover:text-white transition-colors"
              >
                CLEAR FILTERS
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}