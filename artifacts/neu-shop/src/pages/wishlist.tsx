import React, { useSyncExternalStore } from "react";
import { Link } from "wouter";
import { Heart, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { getDemoWishlistProducts, subscribeDemoStore } from "@/lib/demo-store";

export default function Wishlist() {
  const products = useSyncExternalStore(subscribeDemoStore, getDemoWishlistProducts, () => []);

  if (products.length === 0) {
    return (
      <div className="min-h-[70vh] bg-white flex items-center justify-center px-4 text-center">
        <div>
          <div className="w-20 h-20 bg-[#FFF0F3] text-[#FF3F6C] rounded-full flex items-center justify-center mx-auto mb-5">
            <Heart className="w-10 h-10" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#282C3F]">Your wishlist is empty</h1>
          <p className="text-sm text-[#696B79] mt-2 mb-7">Tap the heart on any product to save it here.</p>
          <Link href="/products" className="inline-flex items-center gap-2 bg-[#FF3F6C] text-white font-bold px-8 py-3 rounded-sm text-sm">
            EXPLORE PRODUCTS <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F5F6] min-h-[100dvh]">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-6">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl md:text-3xl font-extrabold uppercase text-[#282C3F]">
            My <span className="text-[#FF3F6C]">Wishlist</span>
          </h1>
          <span className="text-sm font-bold text-[#696B79]">{products.length} items</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
