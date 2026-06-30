import React from "react";
import { Link } from "wouter";
import { 
  useGetCart, 
  getGetCartQueryKey,
  useUpdateCartItem,
  useRemoveCartItem
} from "@workspace/api-client-react";
import { ChevronDown, Check, ShieldCheck, ArrowRight } from "lucide-react";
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
    return <div className="h-[100dvh] bg-[#F5F5F6] flex items-center justify-center">Loading...</div>;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] bg-white text-center p-6">
        <div className="w-32 h-32 mb-6 opacity-30">
          <img src="https://placehold.co/200x200/F5F5F6/A0A0A0?text=Empty+Bag" alt="Empty Bag" className="w-full h-full object-contain" />
        </div>
        <h2 className="text-xl font-bold text-[#282C3F] mb-2">Hey, it feels so light!</h2>
        <p className="text-[#696B79] text-sm mb-8">
          There is nothing in your bag. Let's add some items.
        </p>
        <Link href="/products" className="border border-[#FF3F6C] text-[#FF3F6C] font-bold px-8 py-3 rounded hover:bg-[#FF3F6C] hover:text-white transition-colors">
          ADD ITEMS FROM WISHLIST
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F5F6] min-h-[100dvh] pb-32 md:pb-12">
      {/* Mobile Header */}
      <div className="bg-white p-4 border-b flex items-center gap-4 sticky top-0 z-10 md:hidden">
        <Link href="/" className="text-[#282C3F]">←</Link>
        <div>
          <h1 className="font-bold text-base uppercase tracking-wide">BAG</h1>
          <span className="text-xs text-[#696B79]">{cart.itemCount} ITEMS</span>
        </div>
      </div>

      <div className="container mx-auto md:py-8 max-w-5xl md:flex md:gap-6">
        
        {/* Cart Items List */}
        <div className="md:w-2/3">
          {/* Offers banner */}
          <div className="bg-white p-3 mb-2 md:rounded flex items-start gap-2">
            <div className="mt-0.5">%</div>
            <div>
              <div className="font-bold text-sm text-[#282C3F]">Available Offers</div>
              <ul className="text-xs text-[#696B79] list-disc pl-4 mt-1 space-y-1">
                <li>10% Instant Discount on SBI Credit Cards</li>
              </ul>
            </div>
          </div>

          {/* Items */}
          <div className="bg-white md:rounded divide-y">
            {cart.items.map((item) => (
              <div key={item.id} className="p-4 relative">
                <div className="flex gap-4">
                  {/* Image */}
                  <Link href={`/products/${item.productId}`} className="w-24 shrink-0 relative bg-gray-100 aspect-[3/4]">
                    <img 
                      src={item.imageUrl} 
                      alt={item.productName} 
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  
                  {/* Details */}
                  <div className="flex-1">
                    <Link href={`/products/${item.productId}`} className="font-bold text-sm text-[#282C3F] block mb-1">
                      {item.productName.split(' ')[0]} {/* Fake Brand extraction */}
                    </Link>
                    <div className="text-xs text-[#696B79] truncate mb-2">{item.productName}</div>
                    
                    {/* Size & Qty Pickers (Visual only mostly for layout) */}
                    <div className="flex gap-3 mb-3">
                      <button className="bg-gray-100 text-[#282C3F] text-xs font-bold px-2 py-1 flex items-center gap-1 rounded-sm">
                        Size: M <ChevronDown className="w-3 h-3" />
                      </button>
                      <button 
                        className="bg-gray-100 text-[#282C3F] text-xs font-bold px-2 py-1 flex items-center gap-1 rounded-sm"
                        onClick={(e) => {
                          e.preventDefault();
                          // Cycle 1-5
                          const nq = item.quantity >= 5 ? 1 : item.quantity + 1;
                          handleUpdateQuantity(item.id, nq);
                        }}
                      >
                        Qty: {item.quantity} <ChevronDown className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#282C3F]">₹{item.price.toLocaleString()}</span>
                      <span className="text-xs text-[#696B79] line-through">₹{(item.price * 1.5).toLocaleString()}</span>
                      <span className="text-xs font-bold text-[#FF3F6C]">33% OFF</span>
                    </div>
                    
                    <div className="flex items-center gap-1 mt-2 text-xs text-[#282C3F]">
                      <span className="w-3 h-3 rounded-full bg-green-100 text-green-700 flex items-center justify-center"><Check className="w-2 h-2" /></span>
                      <span className="font-bold text-[#282C3F]">14 days</span> return available
                    </div>
                  </div>
                </div>

                {/* Remove button (X in top right) */}
                <button 
                  onClick={() => handleRemoveItem(item.id)}
                  className="absolute top-4 right-4 text-[#696B79]"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Price Details */}
        <div className="md:w-1/3 mt-2 md:mt-0">
          <div className="bg-white p-4 md:rounded">
            <h3 className="font-bold text-xs uppercase tracking-wide text-[#696B79] mb-4">PRICE DETAILS ({cart.itemCount} Items)</h3>
            
            <div className="space-y-3 text-sm mb-4">
              <div className="flex justify-between text-[#282C3F]">
                <span>Total MRP</span>
                <span>₹{(cart.subtotal * 1.5).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#282C3F]">
                <span>Discount on MRP</span>
                <span className="text-[#03A685]">-₹{((cart.subtotal * 1.5) - cart.subtotal).toLocaleString()}</span>
              </div>
              {cart.discount ? (
                <div className="flex justify-between text-[#282C3F]">
                  <span>Coupon Discount</span>
                  <span className="text-[#FF3F6C]">-₹{cart.discount.toLocaleString()}</span>
                </div>
              ) : null}
              <div className="flex justify-between text-[#282C3F]">
                <span>Platform Fee</span>
                <span className="text-[#03A685]">FREE</span>
              </div>
              <div className="flex justify-between text-[#282C3F]">
                <span>Shipping Fee</span>
                <span className="text-[#03A685]">FREE</span>
              </div>
            </div>
            
            <div className="border-t pt-3 mb-4">
              <div className="flex justify-between font-bold text-[#282C3F]">
                <span>Total Amount</span>
                <span>₹{cart.total.toLocaleString()}</span>
              </div>
            </div>
            
            {/* Desktop Place Order (Fixed to bottom on mobile) */}
            <div className="hidden md:block">
              <Link href="/checkout" className="bg-[#FF3F6C] text-white font-bold w-full py-3 rounded flex items-center justify-center tracking-wide">
                PLACE ORDER
              </Link>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-2 justify-center py-4 text-xs text-[#696B79]">
            <ShieldCheck className="w-5 h-5" /> Safe and Secure Payments. Easy returns. 100% Authentic products.
          </div>
        </div>
      </div>

      {/* Mobile Fixed Bottom Place Order */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex items-center justify-between z-50">
        <div>
          <div className="font-bold text-base text-[#282C3F]">₹{cart.total.toLocaleString()}</div>
          <div className="text-xs font-bold text-[#FF3F6C] cursor-pointer">VIEW DETAILS</div>
        </div>
        <Link href="/checkout" className="bg-[#FF3F6C] text-white font-bold px-8 py-3 rounded text-sm tracking-wide">
          PLACE ORDER
        </Link>
      </div>
    </div>
  );
}