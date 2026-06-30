import React, { useState } from "react";
import { Link } from "wouter";
import { 
  useListBanners, 
  useListCategories, 
  useGetFeaturedProducts, 
  useGetNewArrivals
} from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronRight } from "lucide-react";

export default function Home() {
  const { data: banners, isLoading: loadingBanners } = useListBanners();
  const { data: categories, isLoading: loadingCategories } = useListCategories();
  const { data: featuredProducts, isLoading: loadingFeatured } = useGetFeaturedProducts();
  const { data: newArrivals, isLoading: loadingNew } = useGetNewArrivals();

  // Categories icons setup matching Unsplash strategy
  const categoryIcons = [
    { id: 1, name: "Fashion", query: "photo-1483985988355-763728e1935b" },
    { id: 2, name: "Beauty", query: "photo-1522335789203-aabd1fc54bc9" },
    { id: 3, name: "Footwear", query: "photo-1542291026-7eec264c27ff" },
    { id: 4, name: "Homeliving", query: "photo-1555041469-a586c61ea9bc" },
    { id: 5, name: "Accessories", query: "photo-1611591437281-460bfbe1220a" },
    { id: 6, name: "Mobiles", query: "photo-1610945265064-0e34e5519bbf" },
    { id: 7, name: "Electronics", query: "photo-1498049794561-7780e7231661" }
  ];

  return (
    <div className="flex flex-col bg-white">
      {/* Section A: Scrolling Category Tabs */}
      <div className="overflow-x-auto hide-scrollbar border-b border-gray-100 bg-white sticky top-14 md:top-0 z-40">
        <div className="flex px-3 py-2 gap-2 min-w-max">
          <div className="px-4 py-1.5 rounded-full text-xs font-bold bg-white text-[#FF3F6C] border-b-[3px] border-[#FF3F6C]">FOR YOU</div>
          <div className="px-4 py-1.5 rounded-full text-xs font-bold text-[#696B79] bg-gray-100">MEGA PRICE DROP</div>
          <div className="px-4 py-1.5 rounded-full text-xs font-bold text-[#696B79] bg-gray-100">SUMMER STAPLES</div>
          <div className="px-4 py-1.5 rounded-full text-xs font-bold text-[#696B79] bg-gray-100">WHAT'S NEW</div>
          <div className="px-4 py-1.5 rounded-full text-xs font-bold text-[#696B79] bg-gray-100">MIN 60% OFF</div>
        </div>
      </div>

      {/* Section B: Category Icon Row */}
      <div className="py-4 bg-white overflow-x-auto hide-scrollbar">
        <div className="flex gap-4 px-4 min-w-max">
          {categoryIcons.map((cat) => (
            <Link key={cat.id} href={`/products`} className="flex flex-col items-center gap-1.5 w-16">
              <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border border-gray-100 p-0.5">
                <img 
                  src={`https://images.unsplash.com/${cat.query}?w=150&q=80&auto=format&fit=crop`}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="text-[10px] font-medium text-center text-[#282C3F] w-full truncate">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="h-2 w-full bg-gray-100"></div>

      {/* Section C: Deal Banners Grid */}
      <div className="p-3 bg-white">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-extrabold uppercase tracking-wide text-[#282C3F]">CRAZY DEALS</h2>
          <span className="text-xs font-bold text-[#FF3F6C]">View All <ChevronRight className="w-3 h-3 inline" /></span>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {/* Banner 1 */}
          <Link href="/products" className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&q=80&auto=format&fit=crop" 
              alt="Fashion" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3 text-white">
              <div className="font-extrabold text-lg uppercase leading-tight">MIN. 50% OFF</div>
              <div className="text-xs font-medium mb-1">On Trendy Styles</div>
              <div className="font-bold text-sm tracking-wider">H&M | MANGO</div>
            </div>
          </Link>
          
          {/* Banner 2 */}
          <Link href="/products" className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80&auto=format&fit=crop" 
              alt="Beauty" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3 text-white">
              <div className="font-extrabold text-lg uppercase leading-tight">UNDER ₹399</div>
              <div className="text-xs font-medium mb-1">Skincare Essentials</div>
              <div className="font-bold text-sm tracking-wider">plum | DOT&KEY</div>
            </div>
          </Link>
          
          {/* Banner 3 */}
          <Link href="/products" className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=80&auto=format&fit=crop" 
              alt="Shoes" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3 text-white">
              <div className="font-extrabold text-lg uppercase leading-tight">FLAT 40% OFF</div>
              <div className="text-xs font-medium mb-1">Sneaker Store</div>
              <div className="font-bold text-sm tracking-wider">PUMA | NIKE</div>
            </div>
          </Link>

          {/* Banner 4 */}
          <Link href="/products" className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80&auto=format&fit=crop" 
              alt="Watches" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3 text-white">
              <div className="font-extrabold text-lg uppercase leading-tight">UP TO 60% OFF</div>
              <div className="text-xs font-medium mb-1">Premium Watches</div>
              <div className="font-bold text-sm tracking-wider">FOSSIL | CASIO</div>
            </div>
          </Link>
        </div>
      </div>

      <div className="h-2 w-full bg-gray-100"></div>

      {/* Section D: BRANDS TO BROWSE */}
      <div className="p-3 bg-white">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-extrabold uppercase tracking-wide text-[#282C3F]">BRANDS TO BROWSE</h2>
          <span className="text-[9px] font-bold bg-gray-100 text-gray-500 px-1 rounded border">AD</span>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {/* Ad 1 */}
          <Link href="/products" className="flex flex-col">
            <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden mb-1">
              <img 
                src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&q=80&auto=format&fit=crop" 
                alt="Brand Ad" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-white px-2 py-1 text-xs font-bold border-t border-r border-[#FF3F6C] text-[#FF3F6C]">
                40-60% Off
              </div>
            </div>
            <div className="font-bold text-sm text-center tracking-widest mt-1">LEVI'S</div>
            <div className="text-xs text-center text-[#696B79]">Refresh Your Wardrobe</div>
          </Link>
          
          {/* Ad 2 */}
          <Link href="/products" className="flex flex-col">
            <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden mb-1">
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80&auto=format&fit=crop" 
                alt="Brand Ad" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-white px-2 py-1 text-xs font-bold border-t border-r border-[#FF3F6C] text-[#FF3F6C]">
                Min 50% Off
              </div>
            </div>
            <div className="font-bold text-sm text-center tracking-widest mt-1">VERO MODA</div>
            <div className="text-xs text-center text-[#696B79]">New Season Styles</div>
          </Link>
        </div>
      </div>

      {/* Section E: SPONSORED PRODUCTS */}
      <div className="py-4 bg-[#F5F5F6]">
        <div className="flex items-center justify-between mb-3 px-3">
          <h2 className="text-base font-extrabold uppercase tracking-wide text-[#282C3F]">SPONSORED PRODUCTS</h2>
        </div>
        
        <div className="overflow-x-auto hide-scrollbar px-3 pb-2">
          <div className="flex gap-3 min-w-max">
            {loadingFeatured ? (
               [1,2,3,4].map(i => <div key={i} className="w-[140px] h-[220px] bg-white p-2 shrink-0"><Skeleton className="w-full h-32 mb-2" /></div>)
            ) : featuredProducts?.slice(0, 5).map((product) => (
              <div key={product.id} className="w-[140px] shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section F: WOW-WORTHY DEALS Banner */}
      <div className="bg-gradient-to-r from-purple-800 to-[#FF3F6C] p-6 text-center text-white my-2">
        <h2 className="text-2xl font-extrabold italic tracking-tighter uppercase mb-1">WOW-WORTHY DEALS</h2>
        <p className="text-sm font-bold opacity-90">Prices That Pack A Punch <ChevronRight className="w-3 h-3 inline" /></p>
      </div>

      {/* Section G: Welcome Offers Grid */}
      <div className="p-3 bg-white">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-extrabold uppercase tracking-wide text-[#282C3F]">WELCOME OFFERS</h2>
          <div className="text-xs font-bold bg-[#FF3F6C]/10 text-[#FF3F6C] px-2 py-1 rounded">
            Ends In <span className="font-mono">01h : 13m : 40s</span>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-1.5">
          {/* 6 Grid Items */}
          {[
            { img: "photo-1550614000-4b95d466f28b?w=200", brand: "ROADSTER", discount: "MIN. 70% OFF" },
            { img: "photo-1608228079968-c7681eaef1f2?w=200", brand: "BATA", discount: "UNDER ₹999" },
            { img: "photo-1512436991641-6745cdb1723f?w=200", brand: "ONLY", discount: "FLAT 60% OFF" },
            { img: "photo-1525966222134-fcfa99b8ae77?w=200", brand: "VANS", discount: "MIN. 50% OFF" },
            { img: "photo-1620799140408-edc6dcb6d633?w=200", brand: "W", discount: "40-60% OFF" },
            { img: "photo-1503341455253-b2e723bb3dbb?w=200", brand: "MAC", discount: "FLAT 20% OFF" }
          ].map((item, idx) => (
            <Link key={idx} href="/products" className="flex flex-col relative aspect-[3/4] bg-gray-100 overflow-hidden">
              <img src={`https://images.unsplash.com/${item.img}&q=80&auto=format&fit=crop`} alt={item.brand} className="w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-white text-center py-1 flex flex-col items-center border-t">
                <div className="text-[9px] font-extrabold uppercase">{item.brand}</div>
                <div className="text-[10px] font-bold text-[#FF3F6C] leading-none">{item.discount}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}