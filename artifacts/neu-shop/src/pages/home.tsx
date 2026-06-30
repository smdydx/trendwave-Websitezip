import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { 
  useListBanners, 
  useListCategories, 
  useGetFeaturedProducts, 
  useGetNewArrivals 
} from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronRight, Truck, RefreshCcw, ShieldCheck, CreditCard } from "lucide-react";

export default function Home() {
  const { data: banners, isLoading: loadingBanners } = useListBanners();
  const { data: categories, isLoading: loadingCategories } = useListCategories();
  const { data: featuredProducts, isLoading: loadingFeatured } = useGetFeaturedProducts();
  const { data: newArrivals, isLoading: loadingNew } = useGetNewArrivals();

  // Section 1: Hero Banner Slides
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideData = [
    {
      id: 1,
      image: "photo-1607082348824-0a96f2a4b9da",
      title: "NEW SEASON SALE",
      subtitle: "Up to 70% OFF",
      cta: "SHOP NOW"
    },
    {
      id: 2,
      image: "photo-1483985988355-763728e1935b",
      title: "TRENDING FASHION",
      subtitle: "Shop Latest Styles",
      cta: "EXPLORE"
    },
    {
      id: 3,
      image: "photo-1498049794561-7780e7231661",
      title: "TOP ELECTRONICS",
      subtitle: "Best Prices Guaranteed",
      cta: "BUY NOW"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideData.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slideData.length]);

  // Section 4: Countdown Timer
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 30 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else { hours = 2; minutes = 45; seconds = 30; } // reset for demo
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (val: number) => val.toString().padStart(2, '0');

  // Category Icons Setup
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
      
      {/* SECTION 1: HERO BANNER CAROUSEL */}
      <div className="relative w-full h-56 md:h-80 lg:h-96 overflow-hidden">
        {slideData.map((slide, index) => (
          <div 
            key={slide.id} 
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}
          >
            <img 
              src={`https://images.unsplash.com/${slide.image}?w=1200&q=80&auto=format&fit=crop`} 
              alt={slide.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col justify-center px-6 md:px-12 text-white">
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold uppercase tracking-wide mb-1 md:mb-2">{slide.title}</h2>
              <p className="text-lg md:text-2xl font-bold mb-4 md:mb-6">{slide.subtitle}</p>
              <Link href="/products" className="bg-[#FF3F6C] text-white px-6 py-2.5 md:px-8 md:py-3 w-fit font-bold uppercase tracking-wider hover:bg-rose-600 transition-colors">
                {slide.cta}
              </Link>
            </div>
          </div>
        ))}
        {/* Dot Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {slideData.map((_, idx) => (
            <div 
              key={idx} 
              className={`w-2 h-2 rounded-full ${idx === currentSlide ? "bg-white" : "bg-white/50"}`}
            />
          ))}
        </div>
      </div>

      <div className="h-2 w-full bg-gray-100"></div>

      {/* SECTION 2: QUICK CATEGORY CHIPS */}
      <div className="py-4 bg-white overflow-hidden">
        <div className="overflow-x-auto hide-scrollbar pl-4 pr-4">
          <div className="flex gap-2 min-w-max pb-4">
            {["FOR YOU", "MEGA PRICE DROP", "SUMMER STAPLES", "WHAT'S NEW", "MIN 60% OFF", "NEW ARRIVALS", "TOP BRANDS"].map((chip, idx) => (
              <Link key={idx} href="/products" className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${idx === 0 ? "bg-[#FF3F6C] text-white" : "bg-gray-100 text-[#282C3F] hover:bg-gray-200"}`}>
                {chip}
              </Link>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto hide-scrollbar pl-4 pr-4">
          <div className="flex gap-4 md:gap-6 lg:gap-8 min-w-max justify-start md:justify-center">
            {categoryIcons.map((cat) => (
              <Link key={cat.id} href={`/products?categoryId=${cat.id}`} className="flex flex-col items-center gap-2 group w-[56px] md:w-[72px]">
                <div className="w-[56px] h-[56px] md:w-[72px] md:h-[72px] rounded-full overflow-hidden shrink-0 border-2 border-transparent group-hover:border-[#FF3F6C] transition-colors">
                  <img 
                    src={`https://images.unsplash.com/${cat.query}?w=150&q=80&auto=format&fit=crop`}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[10px] md:text-xs font-bold text-[#282C3F] text-center w-full truncate">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="h-2 w-full bg-gray-100"></div>

      {/* SECTION 3: CRAZY DEALS */}
      <div className="py-6 px-4 bg-white">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wide text-[#282C3F]">CRAZY DEALS</h2>
          <Link href="/products" className="text-xs md:text-sm font-bold text-[#FF3F6C] flex items-center hover:underline">
            View All <ChevronRight className="w-3 h-3 md:w-4 md:h-4 ml-0.5" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
          {[
            { img: "photo-1529139574466-a303027c1d8b", title: "MIN. 50% OFF", sub: "Trendy Styles", brands: "H&M | MANGO" },
            { img: "photo-1522337360788-8b13dee7a37e", title: "UNDER ₹399", sub: "Skincare", brands: "plum | DOT&KEY" },
            { img: "photo-1491553895911-0055eca6402d", title: "FLAT 40% OFF", sub: "Sneaker Store", brands: "PUMA | NIKE" },
            { img: "photo-1543163521-1bf539c55dd2", title: "UP TO 60% OFF", sub: "Premium Watches", brands: "FOSSIL | CASIO" }
          ].map((deal, idx) => (
            <Link key={idx} href="/products" className="relative block aspect-[3/4] group overflow-hidden bg-[#F5F5F6]">
              <img 
                src={`https://images.unsplash.com/${deal.img}?w=500&q=80&auto=format&fit=crop`} 
                alt={deal.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                <div className="font-extrabold text-xl md:text-2xl text-white uppercase leading-tight mb-1">{deal.title}</div>
                <div className="text-sm text-gray-200 font-medium mb-1">{deal.sub}</div>
                <div className="font-bold text-sm text-white tracking-wider">{deal.brands}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="h-2 w-full bg-gray-100"></div>

      {/* SECTION 4: DEAL OF THE DAY */}
      <div className="py-6 px-4 bg-white">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wide text-[#282C3F]">DEAL OF THE DAY</h2>
          <div className="bg-orange-50 text-orange-600 px-3 py-1.5 rounded text-xs md:text-sm font-bold flex items-center gap-1.5">
            Ends in <span className="font-mono bg-orange-100 px-1 rounded">{formatTime(timeLeft.hours)}h : {formatTime(timeLeft.minutes)}m : {formatTime(timeLeft.seconds)}s</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { img: "photo-1551232864-3f0890e580d9", brand: "ROADSTER", discount: "MIN. 70% OFF" },
            { img: "photo-1608228079968-c7681eaef1f2", brand: "BATA", discount: "UNDER ₹999" },
            { img: "photo-1512436991641-6745cdb1723f", brand: "ONLY", discount: "FLAT 60% OFF" },
            { img: "photo-1525966222134-fcfa99b8ae77", brand: "VANS", discount: "MIN. 50% OFF" },
            { img: "photo-1620799140408-edc6dcb6d633", brand: "W", discount: "40-60% OFF" },
            { img: "photo-1503341455253-b2e723bb3dbb", brand: "MAC", discount: "FLAT 20% OFF" }
          ].map((item, idx) => (
            <Link key={idx} href="/products" className="group flex flex-col relative aspect-[3/4] bg-[#F5F5F6] overflow-hidden">
              <img src={`https://images.unsplash.com/${item.img}?w=300&q=80&auto=format&fit=crop`} alt={item.brand} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-sm text-center py-2 flex flex-col items-center border-t border-gray-100 shadow-sm">
                <div className="text-xs md:text-sm font-extrabold uppercase text-[#282C3F] tracking-wide">{item.brand}</div>
                <div className="text-xs md:text-sm font-bold text-[#FF3F6C] leading-none mt-1">{item.discount}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="h-2 w-full bg-gray-100"></div>

      {/* SECTION 5: BRANDS TO BROWSE */}
      <div className="py-6 px-4 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wide text-[#282C3F]">BRANDS TO BROWSE</h2>
            <span className="text-[10px] font-bold bg-gray-100 text-[#696B79] px-1.5 py-0.5 rounded border border-gray-200 uppercase">AD</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { img: "photo-1618354691373-d851c5c3a990", brand: "LEVI'S", discount: "40-60% Off" },
            { img: "photo-1515886657613-9f3515b0c78f", brand: "VERO MODA", discount: "Min 50% Off" },
            { img: "photo-1558769132-cb1aea458c5e", brand: "TOMMY", discount: "Up to 70% Off" },
            { img: "photo-1469334031218-e382a71b716b", brand: "H&M", discount: "Min 30% Off" }
          ].map((ad, idx) => (
            <Link key={idx} href="/products" className="flex flex-col group">
              <div className="relative aspect-[3/4] bg-[#F5F5F6] overflow-hidden mb-2">
                <img 
                  src={`https://images.unsplash.com/${ad.img}?w=500&q=80&auto=format&fit=crop`} 
                  alt={ad.brand} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 bg-white px-3 py-1.5 text-sm md:text-base font-bold text-[#FF3F6C] shadow-sm">
                  {ad.discount}
                </div>
              </div>
              <div className="font-extrabold text-base md:text-lg text-center tracking-widest mt-1 text-[#282C3F]">{ad.brand}</div>
            </Link>
          ))}
        </div>
      </div>

      <div className="h-2 w-full bg-gray-100"></div>

      {/* SECTION 6: TRENDING NOW */}
      <div className="py-6 bg-[#F5F5F6]">
        <div className="flex items-center justify-between mb-4 px-4">
          <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wide text-[#282C3F]">TRENDING NOW</h2>
          <Link href="/products" className="text-xs md:text-sm font-bold text-[#FF3F6C] flex items-center hover:underline">
            See All <ChevronRight className="w-3 h-3 md:w-4 md:h-4 ml-0.5" />
          </Link>
        </div>
        
        <div className="overflow-x-auto hide-scrollbar px-4 pb-4">
          <div className="flex gap-4 min-w-max">
            {loadingFeatured ? (
              [1,2,3,4,5,6].map(i => (
                <div key={i} className="w-36 md:w-44 lg:w-52 h-[280px] md:h-[320px] bg-white p-2 shrink-0 rounded-sm">
                  <Skeleton className="w-full aspect-[3/4] mb-2" />
                  <Skeleton className="w-2/3 h-4 mb-1" />
                  <Skeleton className="w-1/2 h-4 mb-2" />
                  <Skeleton className="w-1/3 h-4" />
                </div>
              ))
            ) : featuredProducts?.map((product) => (
              <div key={product.id} className="w-36 md:w-44 lg:w-52 shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
            {!loadingFeatured && featuredProducts?.length === 0 && (
              <div className="w-full text-center py-8 text-gray-500">No trending products available.</div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 7: WOW-WORTHY DEALS */}
      <div className="bg-gradient-to-r from-[#FF3F6C] to-[#FF6B35] p-8 text-center text-white">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold italic tracking-tighter uppercase mb-2 drop-shadow-md">WOW-WORTHY DEALS</h2>
        <p className="text-lg md:text-xl font-bold opacity-90 drop-shadow-sm flex items-center justify-center gap-1 cursor-pointer">
          Prices That Pack A Punch <ChevronRight className="w-5 h-5" />
        </p>
      </div>

      <div className="py-6 px-4 bg-white">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { img: "photo-1523381210434-271e8be1f52b", label: "ROADSTER 70%" },
            { img: "photo-1556909114-f6e7ad7d3136", label: "V-Guard ₹3,999" },
            { img: "photo-1542291026-7eec264c27ff", label: "VANS 50%" },
            { img: "photo-1525966222134-fcfa99b8ae77", label: "New Balance 45%" },
            { img: "photo-1515886657613-9f3515b0c78f", label: "VERO MODA 50%" },
            { img: "photo-1529139574466-a303027c1d8b", label: "MANGO 50%" }
          ].map((item, idx) => (
            <Link key={idx} href="/products" className="group relative aspect-[2/3] bg-[#F5F5F6] overflow-hidden block">
              <img src={`https://images.unsplash.com/${item.img}?w=300&q=80&auto=format&fit=crop`} alt={item.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-x-0 bottom-0 bg-white/95 py-2 px-1 text-center shadow-[0_-2px_10px_rgba(0,0,0,0.05)] border-t border-gray-100">
                <div className="text-xs md:text-sm font-extrabold text-[#FF3F6C] tracking-wide truncate">{item.label}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="h-2 w-full bg-gray-100"></div>

      {/* SECTION 8: NEW ARRIVALS */}
      <div className="py-6 px-4 bg-white">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wide text-[#282C3F]">NEW ARRIVALS</h2>
          <Link href="/products" className="text-xs md:text-sm font-bold text-[#FF3F6C] flex items-center hover:underline">
            See All <ChevronRight className="w-3 h-3 md:w-4 md:h-4 ml-0.5" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {loadingNew ? (
            [1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="w-full bg-white p-2 border border-gray-100 rounded-sm">
                <Skeleton className="w-full aspect-[3/4] mb-2" />
                <Skeleton className="w-3/4 h-4 mb-1" />
                <Skeleton className="w-1/2 h-4" />
              </div>
            ))
          ) : newArrivals?.slice(0, 8).map((product) => (
            <div key={product.id} className="w-full">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      <div className="h-2 w-full bg-gray-100"></div>

      {/* SECTION 9: SHOP BY CATEGORY */}
      <div className="py-6 px-4 bg-white">
        <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wide text-[#282C3F] mb-4">SHOP BY CATEGORY</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            { name: "Electronics", gradient: "from-blue-500 to-cyan-400", img: "photo-1498049794561-7780e7231661" },
            { name: "Fashion", gradient: "from-pink-500 to-rose-400", img: "photo-1483985988355-763728e1935b" },
            { name: "Mobiles", gradient: "from-purple-600 to-violet-400", img: "photo-1610945265064-0e34e5519bbf" },
            { name: "Beauty", gradient: "from-orange-400 to-amber-300", img: "photo-1522335789203-aabd1fc54bc9" },
            { name: "Home & Kitchen", gradient: "from-green-500 to-emerald-400", img: "photo-1555041469-a586c61ea9bc" },
            { name: "Sports", gradient: "from-red-500 to-orange-400", img: "photo-1517649712527-9836878b23bc" },
            { name: "Footwear", gradient: "from-indigo-500 to-blue-400", img: "photo-1542291026-7eec264c27ff" },
            { name: "Accessories", gradient: "from-teal-500 to-cyan-400", img: "photo-1611591437281-460bfbe1220a" }
          ].map((cat, idx) => (
            <Link key={idx} href={`/products?category=${cat.name}`} className={`relative aspect-[4/3] md:aspect-[16/9] bg-gradient-to-br ${cat.gradient} rounded-lg overflow-hidden group shadow-sm hover:shadow-md transition-shadow`}>
              <img 
                src={`https://images.unsplash.com/${cat.img}?w=400&q=80&auto=format&fit=crop`} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay group-hover:scale-110 transition-transform duration-700"
              />
              <div className="relative h-full p-4 flex flex-col justify-end">
                <h3 className="text-white text-lg md:text-xl font-extrabold uppercase drop-shadow-sm">{cat.name}</h3>
                <div className="flex items-center gap-1 text-white/90 text-xs md:text-sm font-bold mt-1">
                  Shop Now <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="h-2 w-full bg-gray-100"></div>

      {/* SECTION 10: BRANDS IN SPOTLIGHT */}
      <div className="py-6 px-4 bg-white">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-xl md:text-2xl font-extrabold uppercase tracking-wide text-[#282C3F]">BRANDS IN SPOTLIGHT</h2>
          <span className="text-[10px] font-bold bg-gray-100 text-[#696B79] px-1.5 py-0.5 rounded border border-gray-200 uppercase">AD</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Link href="/products" className="relative aspect-[2/3] block group overflow-hidden bg-[#F5F5F6] rounded-sm">
            <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80&auto=format&fit=crop" alt="INDDUS" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-4">
              <h3 className="text-white text-2xl md:text-3xl font-extrabold tracking-widest uppercase mb-1 drop-shadow-md">INDDUS</h3>
              <p className="text-[#FF3F6C] font-extrabold text-lg md:text-xl mb-1">Min. 50% Off</p>
              <p className="text-gray-300 font-bold text-sm md:text-base">Timeless Ethnic Styles</p>
            </div>
          </Link>
          <Link href="/products" className="relative aspect-[2/3] block group overflow-hidden bg-[#F5F5F6] rounded-sm">
            <img src="https://images.unsplash.com/photo-1583391733981-8498408ee4b6?w=600&q=80&auto=format&fit=crop" alt="GaReLKL" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-4">
              <h3 className="text-white text-2xl md:text-3xl font-extrabold tracking-widest uppercase mb-1 drop-shadow-md">GaReLKL</h3>
              <p className="text-[#FF3F6C] font-extrabold text-lg md:text-xl mb-1">Up To 80% Off</p>
              <p className="text-gray-300 font-bold text-sm md:text-base">Ethnic Wear</p>
            </div>
          </Link>
        </div>

        {/* TRUST BADGES */}
        <div className="bg-[#FAFBFC] border border-gray-100 rounded-lg p-4 md:p-6 mb-4">
          <h3 className="text-center font-bold text-[#696B79] uppercase tracking-wider text-xs md:text-sm mb-4">MORE REASONS TO SHOP</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 divide-x divide-y md:divide-y-0 divide-gray-200">
            <div className="flex flex-col items-center text-center px-2 py-4 md:py-0">
              <Truck className="w-8 h-8 md:w-10 md:h-10 text-[#282C3F] mb-3 opacity-80" />
              <div className="font-bold text-[#282C3F] text-sm mb-1">Free Delivery</div>
              <div className="text-xs text-[#696B79]">on orders above ₹499</div>
            </div>
            <div className="flex flex-col items-center text-center px-2 py-4 md:py-0 border-t-0">
              <RefreshCcw className="w-8 h-8 md:w-10 md:h-10 text-[#282C3F] mb-3 opacity-80" />
              <div className="font-bold text-[#282C3F] text-sm mb-1">Easy Returns</div>
              <div className="text-xs text-[#696B79]">within 30 days</div>
            </div>
            <div className="flex flex-col items-center text-center px-2 py-4 md:py-0">
              <ShieldCheck className="w-8 h-8 md:w-10 md:h-10 text-[#282C3F] mb-3 opacity-80" />
              <div className="font-bold text-[#282C3F] text-sm mb-1">100% Genuine</div>
              <div className="text-xs text-[#696B79]">products assured</div>
            </div>
            <div className="flex flex-col items-center text-center px-2 py-4 md:py-0 border-t-0 md:border-l">
              <CreditCard className="w-8 h-8 md:w-10 md:h-10 text-[#282C3F] mb-3 opacity-80" />
              <div className="font-bold text-[#282C3F] text-sm mb-1">Secure Payments</div>
              <div className="text-xs text-[#696B79]">multiple options</div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
