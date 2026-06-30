import React from "react";
import { Link } from "wouter";
import { 
  useGetCart, 
  getGetCartQueryKey,
  useUpdateCartItem,
  useRemoveCartItem
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { getSessionId } from "@/lib/session";
import { useQueryClient } from "@tanstack/react-query";

export default function Cart() {
  const sessionId = getSessionId();
  const queryClient = useQueryClient();
  const updateCartItem = useUpdateCartItem();
  const removeCartItem = useRemoveCartItem();

  const { data: cart, isLoading } = useGetCart(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetCartQueryKey({ sessionId }) } }
  );

  const handleUpdateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateCartItem.mutate(
      { itemId, data: { quantity: newQuantity } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) });
        }
      }
    );
  };

  const handleRemoveItem = (itemId: number) => {
    removeCartItem.mutate(
      { itemId },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) });
        }
      }
    );
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold font-serif mb-8">Your Cart</h1>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-2/3 space-y-4">
            {[1, 2].map(i => <Skeleton key={i} className="w-full h-32 rounded-2xl" />)}
          </div>
          <div className="w-full lg:w-1/3">
            <Skeleton className="w-full h-64 rounded-3xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-bold font-serif mb-3">Your cart is empty</h2>
        <p className="text-muted-foreground max-w-md mb-8">
          Looks like you haven't added anything to your cart yet. Discover something amazing today!
        </p>
        <Link href="/products">
          <Button size="lg" className="rounded-full px-8 font-bold">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-serif mb-8">Your Cart <span className="text-muted-foreground text-xl font-sans font-medium">({cart.itemCount} items)</span></h1>
      
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Cart Items */}
        <div className="w-full lg:w-2/3">
          <div className="bg-card border rounded-3xl overflow-hidden divide-y">
            {cart.items.map((item) => (
              <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center relative">
                <Link href={`/products/${item.productId}`} className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-muted rounded-xl overflow-hidden block">
                  <img 
                    src={item.imageUrl} 
                    alt={item.productName} 
                    className="w-full h-full object-cover"
                  />
                </Link>
                
                <div className="flex-1 flex flex-col justify-between h-full">
                  <div className="pr-8">
                    <Link href={`/products/${item.productId}`} className="font-bold text-base sm:text-lg hover:text-primary transition-colors line-clamp-2 mb-1">
                      {item.productName}
                    </Link>
                    <div className="font-bold text-lg">₹{item.price.toLocaleString()}</div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border rounded-full p-1 bg-background">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="w-8 h-8 rounded-full"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1 || updateCartItem.isPending}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="font-bold w-6 text-center text-sm">{item.quantity}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="w-8 h-8 rounded-full"
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        disabled={updateCartItem.isPending}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
                
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full"
                  onClick={() => handleRemoveItem(item.id)}
                  disabled={removeCartItem.isPending}
                >
                  <Trash2 className="w-5 h-5" />
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <div className="bg-muted/30 border rounded-3xl p-6 lg:p-8 sticky top-24">
            <h2 className="text-xl font-bold font-serif mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-sm font-medium">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="text-foreground">₹{cart.subtotal.toLocaleString()}</span>
              </div>
              {cart.discount ? (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{cart.discount.toLocaleString()}</span>
                </div>
              ) : null}
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery Fee</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>
            </div>
            
            <div className="w-full h-px bg-border mb-6"></div>
            
            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold">Total Amount</span>
              <span className="text-2xl font-bold text-primary">₹{cart.total.toLocaleString()}</span>
            </div>
            
            <Link href="/checkout" className="block w-full">
              <Button className="w-full h-14 rounded-full text-lg font-bold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all">
                Proceed to Checkout <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            
            <p className="text-center text-xs text-muted-foreground mt-4 flex items-center justify-center gap-1">
              Secure checkout provided by NeuShop
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
