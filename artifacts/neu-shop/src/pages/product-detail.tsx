import React, { useState } from "react";
import { useParams } from "wouter";
import { 
  useGetProduct, 
  getGetProductQueryKey,
  useAddToCart,
  getGetCartQueryKey
} from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart, Minus, Plus, Truck, ShieldCheck, ArrowLeft } from "lucide-react";
import { getSessionId } from "@/lib/session";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function ProductDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0");
  
  const [quantity, setQuantity] = useState(1);
  const addToCart = useAddToCart();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: product, isLoading } = useGetProduct(id, {
    query: { enabled: !!id, queryKey: getGetProductQueryKey(id) }
  });

  const handleAddToCart = () => {
    if (!product) return;
    
    addToCart.mutate(
      { data: { sessionId: getSessionId(), productId: product.id, quantity } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId: getSessionId() }) });
          toast({
            title: "Added to cart",
            description: `${quantity}x ${product.name} added to your cart.`,
          });
        },
      }
    );
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
          <Skeleton className="w-full md:w-1/2 aspect-[4/5] rounded-3xl" />
          <div className="w-full md:w-1/2 space-y-6 mt-4">
            <Skeleton className="w-32 h-6" />
            <Skeleton className="w-full h-12" />
            <Skeleton className="w-48 h-8" />
            <Skeleton className="w-full h-32" />
            <Skeleton className="w-full h-12" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center flex flex-col items-center">
        <h1 className="text-3xl font-bold font-serif mb-4">Product not found</h1>
        <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist or has been removed.</p>
        <Link href="/products">
          <Button className="bg-primary text-white">Back to Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/products" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
      </Link>
      
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
        {/* Product Image */}
        <div className="w-full md:w-1/2 lg:w-5/12 shrink-0">
          <div className="bg-muted rounded-3xl overflow-hidden aspect-[4/5] relative border group">
            <img 
              src={product.imageUrl || `https://placehold.co/800x1000/E6DEFF/8800EC?text=${encodeURIComponent(product.name)}`}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            {product.discount && (
              <div className="absolute top-4 left-4 bg-destructive text-white px-3 py-1.5 rounded-lg font-bold shadow-lg">
                {product.discount}% OFF
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="w-full md:w-1/2 lg:w-7/12 flex flex-col">
          <div className="mb-2">
            <Link href={`/products?categoryId=${product.categoryId}`} className="text-sm font-bold text-primary tracking-wider uppercase hover:underline">
              {product.brand || product.categoryName}
            </Link>
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-foreground mb-4 leading-tight">
            {product.name}
          </h1>
          
          {product.rating && (
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center bg-green-50 text-green-700 px-2 py-1 rounded font-bold text-sm">
                {product.rating} <Star className="w-3.5 h-3.5 ml-1 fill-current" />
              </div>
              <span className="text-sm text-muted-foreground font-medium">
                {product.reviewCount} Ratings
              </span>
            </div>
          )}
          
          <div className="flex items-end gap-3 mb-6">
            <span className="text-4xl font-bold text-foreground">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xl text-muted-foreground line-through mb-1">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-sm text-green-600 font-bold mb-1.5 ml-2">Inclusive of all taxes</span>
          </div>
          
          <div className="w-full h-px bg-border my-6"></div>
          
          <div className="mb-8">
            <h3 className="font-bold font-serif text-lg mb-3">Description</h3>
            <p className="text-muted-foreground leading-relaxed">
              {product.description || "Premium quality product from NeuShop. Buy now and get the best deals on this exclusive item."}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex items-center border rounded-full p-1 bg-background h-14 w-full sm:w-32 shrink-0 justify-between">
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-10 h-10 rounded-full hover:bg-muted"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="font-bold text-lg w-8 text-center">{quantity}</span>
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-10 h-10 rounded-full hover:bg-muted"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            
            <Button 
              className="h-14 flex-1 rounded-full text-lg font-bold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 transition-all active:scale-[0.98]"
              onClick={handleAddToCart}
              disabled={addToCart.isPending || !product.inStock}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </Button>
          </div>
          
          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-4 mt-auto">
            <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-2xl">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                <Truck className="w-5 h-5 text-primary" />
              </div>
              <div className="text-sm font-medium">Free Delivery</div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-2xl">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <div className="text-sm font-medium">Genuine Product</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
