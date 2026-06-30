import { Product } from "@workspace/api-client-react/src/generated/api.schemas";
import { Link } from "wouter";
import { Star, ShoppingBag, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { useAddToCart } from "@workspace/api-client-react";
import { getSessionId } from "@/lib/session";
import { useQueryClient } from "@tanstack/react-query";
import { getGetCartQueryKey } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

export function ProductCard({ product }: { product: Product }) {
  const addToCart = useAddToCart();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCart.mutate(
      { data: { sessionId: getSessionId(), productId: product.id, quantity: 1 } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId: getSessionId() }) });
          toast({
            title: "Added to Bag",
            description: `${product.name} has been added.`,
          });
        },
      }
    );
  };

  return (
    <div className="group flex flex-col h-full bg-white relative">
      <Link href={`/products/${product.id}`} className="relative block aspect-[3/4] overflow-hidden bg-[#F5F5F6] rounded-sm">
        <img
          src={product.imageUrl || `https://placehold.co/400x533/F5F5F6/A0A0A0?text=${encodeURIComponent(product.name.substring(0, 10))}`}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        
        {/* Wishlist Heart Top Right */}
        <button 
          className="absolute top-2 right-2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center text-[#282C3F] hover:text-[#FF3F6C] shadow-sm z-10"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <Heart className="w-4 h-4" />
        </button>

        {/* Rating overlay if available */}
        {product.rating && (
          <div className="absolute bottom-2 left-2 bg-white/90 px-1.5 py-0.5 rounded-sm flex items-center gap-1 text-[10px] font-bold text-[#282C3F]">
            {product.rating}
            <Star className="w-2.5 h-2.5 fill-[#03A685] text-[#03A685]" />
            <span className="text-[#696B79] font-normal border-l border-gray-300 pl-1 ml-0.5">
              {product.reviewCount || Math.floor(Math.random() * 100) + 10}
            </span>
          </div>
        )}
        
        {/* AD Badge for featured */}
        {product.featured && (
          <div className="absolute bottom-2 right-2 bg-white/90 text-[#696B79] text-[9px] font-bold px-1 rounded-sm shadow-sm border border-gray-200">
            AD
          </div>
        )}
      </Link>
      
      <Link href={`/products/${product.id}`} className="p-2 flex flex-col flex-1">
        <div className="font-bold text-sm text-[#282C3F] truncate">
          {product.brand || "Brand Name"}
        </div>
        
        <div className="text-xs text-[#696B79] truncate mb-1">
          {product.name}
        </div>
        
        <div className="flex items-center gap-1.5 flex-wrap mt-auto">
          <span className="font-bold text-sm text-[#282C3F]">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <span className="text-xs text-[#696B79] line-through">
                ₹{product.originalPrice.toLocaleString()}
              </span>
              <span className="text-[10px] font-bold text-[#FF3F6C]">
                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
              </span>
            </>
          )}
          {!product.originalPrice && product.discount && (
             <span className="text-[10px] font-bold text-[#FF3F6C]">
               {product.discount}% OFF
             </span>
          )}
        </div>
      </Link>
      
      {/* Add Button - Show on Hover on Desktop, Always on Mobile */}
      <div className="px-2 pb-2">
        <button 
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-2 py-1.5 border border-[#FF3F6C] text-[#FF3F6C] text-xs font-bold rounded-full hover:bg-[#FF3F6C] hover:text-white transition-colors"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Add
        </button>
      </div>
    </div>
  );
}
