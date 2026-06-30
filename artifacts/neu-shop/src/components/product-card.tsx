import { Product } from "@workspace/api-client-react/src/generated/api.schemas";
import { Link } from "wouter";
import { Star, ShoppingCart } from "lucide-react";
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
            title: "Added to cart",
            description: `${product.name} has been added to your cart.`,
          });
        },
      }
    );
  };

  return (
    <Link href={`/products/${product.id}`} className="group flex flex-col h-full overflow-hidden bg-card rounded-2xl border border-transparent hover:border-primary/10 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted/20">
        <img
          src={product.imageUrl || `https://placehold.co/400x500/E6DEFF/8800EC?text=${encodeURIComponent(product.name)}`}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.discount ? (
          <div className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-md">
            {product.discount}% OFF
          </div>
        ) : null}
        {product.isNew && !product.discount && (
          <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-md">
            NEW
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
          <span className="font-semibold text-primary">{product.brand}</span>
        </div>
        
        <h3 className="font-medium text-sm sm:text-base line-clamp-2 mb-2 group-hover:text-primary transition-colors flex-1">
          {product.name}
        </h3>
        
        <div className="flex items-center justify-between mt-auto">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-base sm:text-lg">₹{product.price.toLocaleString()}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-muted-foreground line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            {product.rating && (
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs font-medium">{product.rating}</span>
                <span className="text-[10px] text-muted-foreground">({product.reviewCount || 0})</span>
              </div>
            )}
          </div>
          
          <Button 
            size="icon" 
            variant="secondary" 
            className="rounded-full w-8 h-8 sm:w-10 sm:h-10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all bg-secondary text-primary hover:bg-primary hover:text-white"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Link>
  );
}
