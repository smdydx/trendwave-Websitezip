import React, { useState } from "react";
import { 
  useListProducts, 
  getListProductsQueryKey,
  useListCategories
} from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocation } from "wouter";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Products() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const initialCategoryId = searchParams.get("categoryId") ? parseInt(searchParams.get("categoryId")!) : null;
  const initialSearch = searchParams.get("search") || null;

  const [categoryId, setCategoryId] = useState<number | null>(initialCategoryId);
  const [search, setSearch] = useState<string | null>(initialSearch);
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const { data: categories } = useListCategories();
  const { data: products, isLoading } = useListProducts(
    { categoryId, search, sortBy },
    { query: { queryKey: getListProductsQueryKey({ categoryId, search, sortBy }) } }
  );

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      {/* Mobile Filters Toggle */}
      <div className="md:hidden flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold font-serif">All Products</h1>
        <Button variant="outline" onClick={() => setIsMobileFiltersOpen(true)}>
          <Filter className="w-4 h-4 mr-2" /> Filters
        </Button>
      </div>

      {/* Sidebar Filters */}
      <aside className={`
        fixed inset-0 z-50 bg-background md:static md:w-64 md:shrink-0 md:bg-transparent md:block
        ${isMobileFiltersOpen ? 'block p-4 overflow-y-auto' : 'hidden'}
      `}>
        <div className="flex items-center justify-between md:hidden mb-6">
          <h2 className="text-xl font-bold font-serif">Filters</h2>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileFiltersOpen(false)}>
            <X className="w-6 h-6" />
          </Button>
        </div>

        <div className="space-y-8">
          {/* Search */}
          <div>
            <h3 className="font-bold mb-3 uppercase text-xs tracking-wider text-muted-foreground">Search</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                defaultValue={search || ""}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setSearch(e.currentTarget.value || null);
                    setIsMobileFiltersOpen(false);
                  }
                }}
                className="w-full h-10 pl-9 pr-4 rounded-md bg-muted/50 border border-transparent focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm"
              />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold mb-3 uppercase text-xs tracking-wider text-muted-foreground">Categories</h3>
            <div className="space-y-2">
              <div 
                className={`text-sm cursor-pointer py-1 ${categoryId === null ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground'}`}
                onClick={() => { setCategoryId(null); setIsMobileFiltersOpen(false); }}
              >
                All Categories
              </div>
              {categories?.map((cat) => (
                <div 
                  key={cat.id}
                  className={`text-sm cursor-pointer py-1 ${categoryId === cat.id ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground'}`}
                  onClick={() => { setCategoryId(cat.id); setIsMobileFiltersOpen(false); }}
                >
                  {cat.name} <span className="text-xs opacity-60">({cat.productCount})</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div>
            <h3 className="font-bold mb-3 uppercase text-xs tracking-wider text-muted-foreground">Sort By</h3>
            <div className="space-y-2">
              {[
                { value: null, label: "Relevance" },
                { value: "price_asc", label: "Price: Low to High" },
                { value: "price_desc", label: "Price: High to Low" },
                { value: "newest", label: "Newest Arrivals" },
              ].map((sort) => (
                <div 
                  key={sort.value || 'null'}
                  className={`text-sm cursor-pointer py-1 ${sortBy === sort.value ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground'}`}
                  onClick={() => { setSortBy(sort.value); setIsMobileFiltersOpen(false); }}
                >
                  {sort.label}
                </div>
              ))}
            </div>
          </div>
          
          {(categoryId !== null || search !== null || sortBy !== null) && (
            <Button 
              variant="outline" 
              className="w-full text-destructive border-destructive hover:bg-destructive hover:text-white"
              onClick={() => {
                setCategoryId(null);
                setSearch(null);
                setSortBy(null);
                setIsMobileFiltersOpen(false);
              }}
            >
              Clear Filters
            </Button>
          )}
        </div>
      </aside>

      {/* Product Grid */}
      <main className="flex-1">
        <div className="hidden md:flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold font-serif">
            {search ? `Search results for "${search}"` : 
             categoryId ? categories?.find(c => c.id === categoryId)?.name || 'Category' : 
             'All Products'}
          </h1>
          <span className="text-sm text-muted-foreground">{products?.length || 0} items found</span>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex flex-col gap-2">
                <Skeleton className="aspect-[4/5] rounded-2xl" />
                <Skeleton className="w-full h-4 mt-2" />
                <Skeleton className="w-1/2 h-4" />
              </div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold font-serif mb-2">No products found</h2>
            <p className="text-muted-foreground max-w-md mb-6">
              We couldn't find any products matching your current filters. Try adjusting your search or categories.
            </p>
            <Button 
              onClick={() => {
                setCategoryId(null);
                setSearch(null);
                setSortBy(null);
              }}
              className="bg-primary text-white"
            >
              Clear all filters
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
