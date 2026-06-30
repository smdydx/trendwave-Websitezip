import React, { useState } from "react";
import { useParams } from "wouter";
import { 
  useGetProduct, 
  getGetProductQueryKey,
  useAddToCart,
  getGetCartQueryKey
} from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Star, ShoppingBag, Heart, ChevronRight, Share2, Truck, Ruler } from "lucide-react";
import { getSessionId } from "@/lib/session";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0");
  
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const addToCart = useAddToCart();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: product, isLoading } = useGetProduct(id, {
    query: { enabled: !!id, queryKey: getGetProductQueryKey(id) }
  });

  const handleAddToCart = () => {
    if (!product) return;
    
    addToCart.mutate(
      { data: { sessionId: getSessionId(), productId: product.id, quantity: 1 } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId: getSessionId() }) });
          toast({
            title: "Added to Bag",
            description: `${product.name} added to your bag.`,
          });
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="flex flex-col bg-white">
        <Skeleton className="w-full aspect-[3/4] rounded-none" />
        <div className="p-4 space-y-4">
          <Skeleton className="w-32 h-6" />
          <Skeleton className="w-full h-4" />
          <Skeleton className="w-48 h-8" />
          <Skeleton className="w-full h-12" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-white h-[100dvh]">
        <h1 className="text-xl font-bold mb-2">Product not found</h1>
        <p className="text-[#696B79]">This item is currently unavailable.</p>
      </div>
    );
  }

  const sizes = ["S", "M", "L", "XL", "XXL"];

  return (
    <div className="flex flex-col bg-[#F5F5F6] min-h-[100dvh]">
      {/* Product Image Full Width */}
      <div className="w-full relative bg-white">
        <img 
          src={product.imageUrl || `https://placehold.co/800x1066/F5F5F6/A0A0A0?text=${encodeURIComponent(product.name)}`}
          alt={product.name}
          className="w-full aspect-[3/4] object-cover"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-3">
          <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-[#282C3F] shadow-sm">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-[#282C3F] shadow-sm">
            <Heart className="w-5 h-5" />
          </button>
        </div>
        {product.rating && (
          <div className="absolute bottom-4 left-4 bg-white/90 px-2 py-1 rounded flex items-center gap-1 font-bold text-sm shadow-sm">
            {product.rating} <Star className="w-3.5 h-3.5 fill-[#03A685] text-[#03A685]" />
            <span className="text-[#696B79] font-normal text-xs border-l pl-1.5 ml-0.5">| {product.reviewCount || 23} Ratings</span>
          </div>
        )}
      </div>

      {/* Main Details */}
      <div className="bg-white p-4 mb-2">
        <h1 className="font-bold text-lg text-[#282C3F] mb-1">
          {product.brand || "NeuShop Brand"}
        </h1>
        <h2 className="text-base text-[#696B79] mb-3 leading-snug">
          {product.name}
        </h2>
        
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-2xl font-bold text-[#282C3F]">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <span className="text-base text-[#696B79] line-through">
                ₹{product.originalPrice.toLocaleString()}
              </span>
              <span className="text-base font-bold text-[#FF3F6C]">
                ({Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF)
              </span>
            </>
          )}
        </div>
        <p className="text-[#03A685] font-bold text-xs mb-4">inclusive of all taxes</p>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <button 
            className="flex-1 bg-[#FF3F6C] text-white font-bold py-3.5 rounded flex items-center justify-center gap-2"
            onClick={handleAddToCart}
            disabled={addToCart.isPending || !product.inStock}
          >
            <ShoppingBag className="w-5 h-5" />
            {product.inStock ? "ADD TO BAG" : "OUT OF STOCK"}
          </button>
          <button className="flex-1 border border-[#696B79] text-[#282C3F] font-bold py-3.5 rounded flex items-center justify-center gap-2">
            <Heart className="w-5 h-5" />
            WISHLIST
          </button>
        </div>
      </div>

      {/* Size Selection */}
      <div className="bg-white p-4 mb-2">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-sm uppercase tracking-wide">SELECT SIZE</h3>
          <span className="text-[#FF3F6C] text-sm font-bold flex items-center gap-1">
            SIZE CHART <ChevronRight className="w-4 h-4" />
          </span>
        </div>
        
        <div className="flex gap-3 overflow-x-auto hide-scrollbar">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`w-12 h-12 rounded-full border shrink-0 flex items-center justify-center font-bold transition-colors ${
                selectedSize === size 
                  ? "border-[#FF3F6C] text-[#FF3F6C]" 
                  : "border-gray-300 text-[#282C3F] hover:border-[#FF3F6C]"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Delivery */}
      <div className="bg-white p-4 mb-2">
        <h3 className="font-bold text-sm uppercase tracking-wide mb-4 flex items-center gap-2">
          DELIVERY OPTIONS <Truck className="w-5 h-5" />
        </h3>
        <div className="flex border rounded overflow-hidden mb-4">
          <input 
            type="text" 
            placeholder="Enter pincode" 
            className="flex-1 px-3 py-2 outline-none text-sm"
          />
          <button className="bg-white text-[#FF3F6C] font-bold px-4 text-sm border-l hover:bg-gray-50">
            Check
          </button>
        </div>
        <p className="text-xs text-[#696B79]">Please enter PIN code to check delivery time & Pay on Delivery Availability</p>
        
        <div className="mt-4 space-y-3 text-sm text-[#282C3F]">
          <p>100% Original Products</p>
          <p>Pay on delivery might be available</p>
          <p>Easy 14 days returns and exchanges</p>
        </div>
      </div>

      {/* Product Details */}
      <div className="bg-white p-4 mb-8">
        <h3 className="font-bold text-sm uppercase tracking-wide mb-4 flex items-center gap-2">
          PRODUCT DETAILS <Ruler className="w-5 h-5" />
        </h3>
        <p className="text-sm text-[#696B79] leading-relaxed mb-4">
          {product.description || "Premium quality merchandise from our exclusive collection. Designed for comfort and style to match your everyday needs."}
        </p>
        <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
          <div>
            <span className="text-[#696B79] block text-xs mb-1">Brand</span>
            <span className="text-[#282C3F]">{product.brand || "NeuShop"}</span>
          </div>
          <div>
            <span className="text-[#696B79] block text-xs mb-1">Category</span>
            <span className="text-[#282C3F]">{product.categoryName || "Fashion"}</span>
          </div>
          <div>
            <span className="text-[#696B79] block text-xs mb-1">Stock</span>
            <span className="text-[#282C3F]">{product.inStock ? "Available" : "Out of stock"}</span>
          </div>
        </div>
      </div>
      
    </div>
  );
}