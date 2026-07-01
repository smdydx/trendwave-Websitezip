import React, { useSyncExternalStore } from "react";
import { type Product } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Star, ShoppingBag, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  addDemoCartItem,
  getDemoWishlistIds,
  subscribeDemoStore,
  toggleDemoWishlist,
} from "@/lib/demo-store";

export function ProductCard({ product }: { product: Product }) {
  const { toast } = useToast();
  const wishlistIds = useSyncExternalStore(subscribeDemoStore, getDemoWishlistIds, () => []);
  const isWishlisted = wishlistIds.includes(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addDemoCartItem(product);
    toast({ title: "Added to Bag", description: `${product.name} has been added.` });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleDemoWishlist(product);
    toast({
      title: added ? "Added to Wishlist" : "Removed from Wishlist",
      description: product.name,
    });
  };

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : product.discount || null;

  return (
    <div className="group flex flex-col h-full bg-white relative overflow-hidden">
      {/* Image with zoom on hover */}
      <Link href={`/products/${product.id}`} className="relative block aspect-[3/4] overflow-hidden bg-[#F5F5F6]">
        <img
          src={
            product.imageUrl ||
            `https://placehold.co/400x533/F5F5F6/A0A0A0?text=${encodeURIComponent(product.name.substring(0, 10))}`
          }
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80&auto=format&fit=crop";
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Wishlist — appears on hover desktop, always on mobile */}
        <button
          className={`absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm z-10 transition-colors md:opacity-0 md:group-hover:opacity-100 opacity-100 ${isWishlisted ? "text-[#FF3F6C]" : "hover:text-[#FF3F6C]"}`}
          onClick={handleWishlist}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
        </button>

        {/* Discount badge */}
        {discountPct && discountPct >= 20 && (
          <div className="absolute top-2 left-2 bg-[#FF3F6C] text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-sm z-10">
            {discountPct}% OFF
          </div>
        )}

        {/* Rating */}
        {product.rating && (
          <div className="absolute bottom-2 left-2 bg-white/90 px-1.5 py-0.5 rounded-sm flex items-center gap-1 text-[10px] font-bold text-[#282C3F] shadow-sm">
            {product.rating}
            <Star className="w-2.5 h-2.5 fill-[#03A685] text-[#03A685]" />
            <span className="text-[#696B79] font-normal border-l border-gray-300 pl-1 ml-0.5">
              {product.reviewCount ?? Math.floor(Math.random() * 200) + 50}
            </span>
          </div>
        )}
      </Link>

      {/* Info */}
      <Link href={`/products/${product.id}`} className="px-2 pt-2 flex flex-col flex-1">
        <div className="font-extrabold text-sm text-[#282C3F] truncate leading-tight">
          {product.brand || "Trend Wave"}
        </div>
        <div className="text-xs text-[#696B79] truncate mt-0.5 mb-2 leading-snug">
          {product.name}
        </div>
        <div className="flex items-center gap-1.5 flex-wrap mt-auto">
          <span className="font-bold text-sm text-[#282C3F]">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <span className="text-xs text-[#696B79] line-through">₹{product.originalPrice.toLocaleString()}</span>
              <span className="text-[10px] font-bold text-[#FF3F6C]">{discountPct}% OFF</span>
            </>
          )}
          {!product.originalPrice && discountPct && (
            <span className="text-[10px] font-bold text-[#FF3F6C]">{discountPct}% OFF</span>
          )}
        </div>
      </Link>

      {/* Add to bag button */}
      <div className="px-2 pb-2 pt-2">
        <button
          onClick={handleAddToCart}
          disabled={product.inStock === false}
          className="w-full flex items-center justify-center gap-1.5 py-1.5 border border-[#FF3F6C] text-[#FF3F6C] text-xs font-bold rounded-full hover:bg-[#FF3F6C] hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          {product.inStock !== false ? "ADD TO BAG" : "OUT OF STOCK"}
        </button>
      </div>
    </div>
  );
}
