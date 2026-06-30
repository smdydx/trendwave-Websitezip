import React from "react";
import { Link } from "wouter";
import { 
  useListBanners, 
  useListCategories, 
  useGetFeaturedProducts, 
  useGetNewArrivals,
  useGetStoreSummary
} from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ChevronRight, ArrowRight, TrendingUp, Sparkles } from "lucide-react";

export default function Home() {
  const { data: banners, isLoading: loadingBanners } = useListBanners();
  const { data: categories, isLoading: loadingCategories } = useListCategories();
  const { data: featuredProducts, isLoading: loadingFeatured } = useGetFeaturedProducts();
  const { data: newArrivals, isLoading: loadingNew } = useGetNewArrivals();
  const { data: storeSummary } = useGetStoreSummary();

  return (
    <div className="flex flex-col gap-12 pb-12">
      {/* Hero Banners */}
      <section className="relative">
        {loadingBanners ? (
          <Skeleton className="w-full h-[300px] md:h-[500px] rounded-none" />
        ) : (
          <div className="w-full overflow-hidden flex snap-x snap-mandatory">
            {banners?.map((banner) => (
              <div 
                key={banner.id} 
                className="w-full shrink-0 snap-center relative h-[300px] md:h-[500px] flex items-center bg-muted"
                style={{ backgroundColor: banner.bgColor || undefined }}
              >
                <img 
                  src={banner.imageUrl} 
                  alt={banner.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
                <div className="relative z-10 container mx-auto px-4 md:px-8 text-white">
                  <h1 className="text-4xl md:text-6xl font-bold font-serif mb-2 max-w-xl leading-tight">
                    {banner.title}
                  </h1>
                  {banner.subtitle && (
                    <p className="text-lg md:text-xl mb-6 max-w-lg opacity-90">
                      {banner.subtitle}
                    </p>
                  )}
                  {banner.ctaLink && (
                    <Link href={banner.ctaLink}>
                      <Button size="lg" className="bg-primary text-white hover:bg-primary/90 font-bold rounded-full px-8">
                        {banner.ctaText || "Shop Now"}
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold font-serif text-foreground">Explore Categories</h2>
          <Link href="/categories">
            <Button variant="ghost" className="text-primary font-semibold">
              View All <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
        
        {loadingCategories ? (
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <Skeleton className="w-20 h-20 md:w-28 md:h-28 rounded-full" />
                <Skeleton className="w-16 h-4" />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex overflow-x-auto pb-4 gap-4 md:gap-8 snap-x hide-scrollbar">
            {categories?.map((category) => (
              <Link key={category.id} href={`/products?categoryId=${category.id}`} className="flex flex-col items-center gap-3 snap-start group shrink-0 w-[100px] md:w-[140px]">
                <div className="w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden bg-secondary border-4 border-transparent group-hover:border-primary/20 transition-all duration-300">
                  <img 
                    src={category.imageUrl || `https://placehold.co/200x200/E6DEFF/8800EC?text=${encodeURIComponent(category.name)}`} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <span className="text-sm font-semibold text-center group-hover:text-primary transition-colors">{category.name}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold font-serif text-foreground">Trending Now</h2>
          </div>
          <Link href="/products?featured=true">
            <Button variant="ghost" className="text-primary font-semibold">
              See More <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
        
        {loadingFeatured ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex flex-col gap-2">
                <Skeleton className="aspect-[4/5] rounded-2xl" />
                <Skeleton className="w-full h-4 mt-2" />
                <Skeleton className="w-1/2 h-4" />
                <Skeleton className="w-1/3 h-6 mt-2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {featuredProducts?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold font-serif text-foreground">New Arrivals</h2>
          </div>
          <Link href="/products?new=true">
            <Button variant="ghost" className="text-primary font-semibold">
              See More <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
        
        {loadingNew ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex flex-col gap-2">
                <Skeleton className="aspect-[4/5] rounded-2xl" />
                <Skeleton className="w-full h-4 mt-2" />
                <Skeleton className="w-1/2 h-4" />
                <Skeleton className="w-1/3 h-6 mt-2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {newArrivals?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Store Stats */}
      {storeSummary && (
        <section className="container mx-auto px-4 py-8">
          <div className="bg-primary text-primary-foreground rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 bg-[url('https://placehold.co/1200x400/8800EC/6000B0?text=+')] bg-cover bg-center bg-blend-multiply">
            <div className="text-center md:text-left max-w-md">
              <h2 className="text-3xl font-bold font-serif mb-4">Everything you need, in one place.</h2>
              <p className="text-primary-foreground/80 text-lg">Shop the latest trends with India's most modern shopping app.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center w-full md:w-auto">
              <div>
                <div className="text-4xl font-bold font-serif mb-1">{storeSummary.totalProducts}+</div>
                <div className="text-sm uppercase tracking-wider text-primary-foreground/80 font-medium">Products</div>
              </div>
              <div>
                <div className="text-4xl font-bold font-serif mb-1">{storeSummary.totalCategories}</div>
                <div className="text-sm uppercase tracking-wider text-primary-foreground/80 font-medium">Categories</div>
              </div>
              <div>
                <div className="text-4xl font-bold font-serif mb-1">{storeSummary.activeDeals}</div>
                <div className="text-sm uppercase tracking-wider text-primary-foreground/80 font-medium">Active Deals</div>
              </div>
              <div>
                <div className="text-4xl font-bold font-serif mb-1">{storeSummary.newArrivals}</div>
                <div className="text-sm uppercase tracking-wider text-primary-foreground/80 font-medium">New This Week</div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
