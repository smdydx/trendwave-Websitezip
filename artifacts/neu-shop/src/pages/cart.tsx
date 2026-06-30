import React from "react";
import { Link } from "wouter";
import {
  useGetCart,
  getGetCartQueryKey,
  useUpdateCartItem,
  useRemoveCartItem,
} from "@workspace/api-client-react";
import { ChevronDown, Check, ShieldCheck, X, ChevronRight, Tag, Truck } from "lucide-react";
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

  const handleUpdateQuantity = (itemId: number, newQty: number) => {
    if (newQty < 1) return;
    updateCartItem.mutate(
      { itemId, data: { quantity: newQty } },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) }) }
    );
  };

  const handleRemove = (itemId: number) => {
    removeCartItem.mutate(
      { itemId },
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) }) }
    );
  };

  if (isLoading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#FF3F6C] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center p-6 bg-white">
        <div className="text-8xl mb-6">🛍️</div>
        <h2 className="text-2xl font-extrabold text-[#282C3F] mb-2">Your bag is empty!</h2>
        <p className="text-[#696B79] text-sm mb-8 max-w-xs">
          Looks like you haven't added anything yet. Start exploring!
        </p>
        <Link
          href="/products"
          className="bg-[#FF3F6C] text-white font-extrabold px-10 py-3.5 rounded text-sm tracking-wide hover:bg-[#e83560] transition-colors"
        >
          START SHOPPING
        </Link>
      </div>
    );
  }

  const originalTotal = cart.subtotal * 1.5;
  const saved = originalTotal - cart.subtotal;

  return (
    <div className="bg-[#F5F5F6] min-h-[100dvh] pb-28 md:pb-0">
      {/* Breadcrumb */}
      <div className="hidden md:flex items-center gap-1 bg-white border-b px-6 lg:px-10 py-3 max-w-screen-2xl mx-auto text-xs text-[#696B79]">
        <Link href="/" className="hover:text-[#FF3F6C]">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="font-semibold text-[#282C3F]">Shopping Bag</span>
        <span className="ml-1 text-[#696B79]">({cart.itemCount} items)</span>
      </div>

      {/* Mobile header */}
      <div className="md:hidden bg-white border-b px-4 py-3 flex items-center gap-3">
        <Link href="/" className="text-[#282C3F]">←</Link>
        <div>
          <h1 className="font-extrabold text-base uppercase tracking-wide">MY BAG</h1>
          <span className="text-xs text-[#696B79]">{cart.itemCount} ITEMS</span>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto md:px-6 lg:px-10 md:py-6">
        <div className="md:flex md:gap-6 lg:gap-8">

          {/* Left: Items */}
          <div className="flex-1 min-w-0">
            {/* Offer strip */}
            <div className="bg-white px-4 py-3 mb-2 md:rounded-sm border-b md:border flex items-center gap-3">
              <Tag className="w-4 h-4 text-[#FF3F6C] shrink-0" />
              <div className="text-sm">
                <span className="font-bold text-[#282C3F]">Available Offers: </span>
                <span className="text-[#696B79]">10% off on SBI cards • Use code </span>
                <span className="font-bold text-[#FF3F6C]">NEUFIRST</span>
              </div>
            </div>

            {/* Cart items */}
            <div className="bg-white md:rounded-sm md:border divide-y divide-gray-100">
              {cart.items.map((item) => {
                const originalPrice = item.price * 1.5;
                const discPct = 33;
                return (
                  <div key={item.id} className="p-4 md:p-5 relative group">
                    <div className="flex gap-4">
                      {/* Image with zoom */}
                      <Link
                        href={`/products/${item.productId}`}
                        className="w-24 md:w-28 shrink-0 block bg-[#F5F5F6] aspect-[3/4] overflow-hidden"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.productName}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="pr-8">
                          <Link href={`/products/${item.productId}`} className="font-extrabold text-sm md:text-base text-[#282C3F] block leading-tight hover:text-[#FF3F6C] transition-colors">
                            {item.productName.split(" ")[0]}
                          </Link>
                          <div className="text-xs md:text-sm text-[#696B79] mt-0.5 truncate">{item.productName}</div>
                        </div>

                        {/* Size & Qty */}
                        <div className="flex gap-2 mt-3">
                          <div className="bg-gray-100 text-[#282C3F] text-xs font-bold px-2.5 py-1.5 flex items-center gap-1 rounded-sm cursor-pointer hover:bg-gray-200">
                            Size: M <ChevronDown className="w-3 h-3" />
                          </div>
                          <button
                            className="bg-gray-100 text-[#282C3F] text-xs font-bold px-2.5 py-1.5 flex items-center gap-1 rounded-sm hover:bg-gray-200 transition-colors"
                            onClick={() => {
                              const nq = item.quantity >= 5 ? 1 : item.quantity + 1;
                              handleUpdateQuantity(item.id, nq);
                            }}
                          >
                            Qty: {item.quantity} <ChevronDown className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-2 mt-3 flex-wrap">
                          <span className="font-extrabold text-base text-[#282C3F]">₹{item.price.toLocaleString()}</span>
                          <span className="text-sm text-[#696B79] line-through">₹{Math.round(originalPrice).toLocaleString()}</span>
                          <span className="text-xs font-extrabold text-[#FF3F6C] bg-[#FFF0F3] px-1.5 py-0.5 rounded-sm">{discPct}% OFF</span>
                        </div>

                        {/* Returns */}
                        <div className="flex items-center gap-1.5 mt-2 text-xs text-[#282C3F]">
                          <span className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 text-green-600" />
                          </span>
                          <span><span className="font-bold">30 days</span> hassle-free returns & exchanges</span>
                        </div>

                        {/* Delivery info */}
                        <div className="flex items-center gap-1.5 mt-1 text-xs text-[#696B79]">
                          <Truck className="w-3.5 h-3.5 shrink-0" />
                          <span>Delivered by <span className="font-bold text-[#282C3F]">Tomorrow</span> — FREE</span>
                        </div>
                      </div>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center text-[#696B79] hover:text-[#FF3F6C] hover:bg-pink-50 rounded-full transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Price Summary */}
          <div className="md:w-80 lg:w-96 shrink-0 mt-3 md:mt-0">
            {/* Savings banner */}
            <div className="bg-[#F0FDF4] border border-green-200 rounded-sm px-4 py-3 mb-3 text-sm text-green-700 font-semibold flex items-center gap-2">
              <span className="text-green-500">🎉</span>
              You are saving <span className="font-extrabold text-green-800">₹{Math.round(saved).toLocaleString()}</span> on this order!
            </div>

            <div className="bg-white md:rounded-sm md:border p-5 sticky top-[120px]">
              <h3 className="font-extrabold text-xs uppercase tracking-widest text-[#696B79] mb-5 pb-3 border-b">
                PRICE DETAILS ({cart.itemCount} Items)
              </h3>

              <div className="space-y-3.5 text-sm mb-5">
                <div className="flex justify-between text-[#282C3F]">
                  <span>Total MRP</span>
                  <span>₹{Math.round(originalTotal).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#282C3F]">
                  <span>Discount on MRP</span>
                  <span className="text-[#03A685] font-bold">−₹{Math.round(saved).toLocaleString()}</span>
                </div>
                {cart.discount ? (
                  <div className="flex justify-between text-[#282C3F]">
                    <span>Coupon Discount</span>
                    <span className="text-[#FF3F6C] font-bold">−₹{cart.discount.toLocaleString()}</span>
                  </div>
                ) : null}
                <div className="flex justify-between text-[#282C3F]">
                  <span>Platform Fee</span>
                  <span className="text-[#03A685] font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-[#282C3F]">
                  <span>Shipping Fee</span>
                  <span className="text-[#03A685] font-bold">FREE</span>
                </div>
              </div>

              <div className="border-t pt-4 mb-5">
                <div className="flex justify-between font-extrabold text-base text-[#282C3F]">
                  <span>Total Amount</span>
                  <span>₹{Math.round(cart.total).toLocaleString()}</span>
                </div>
              </div>

              {/* Coupon */}
              <div className="flex items-center gap-2 border border-dashed border-[#FF3F6C] rounded-sm px-3 py-2.5 mb-5 cursor-pointer hover:bg-[#FFF0F3] transition-colors">
                <Tag className="w-4 h-4 text-[#FF3F6C]" />
                <span className="text-sm font-bold text-[#FF3F6C]">Apply Coupon Code</span>
                <ChevronRight className="w-4 h-4 text-[#FF3F6C] ml-auto" />
              </div>

              {/* Desktop Place Order */}
              <div className="hidden md:block">
                <Link
                  href="/checkout"
                  className="block w-full bg-[#FF3F6C] text-white font-extrabold py-4 rounded text-center text-sm uppercase tracking-widest hover:bg-[#e83560] transition-colors"
                >
                  PLACE ORDER
                </Link>
              </div>

              <div className="hidden md:flex items-center gap-2 justify-center mt-4 text-xs text-[#696B79]">
                <ShieldCheck className="w-4 h-4" /> Safe &amp; Secure Payments · 100% Authentic
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile fixed bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t px-4 py-3 flex items-center justify-between z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.1)]">
        <div>
          <div className="font-extrabold text-lg text-[#282C3F]">₹{Math.round(cart.total).toLocaleString()}</div>
          <div className="text-xs font-bold text-[#03A685]">Saving ₹{Math.round(saved).toLocaleString()}</div>
        </div>
        <Link
          href="/checkout"
          className="bg-[#FF3F6C] text-white font-extrabold px-8 py-3.5 rounded text-sm tracking-widest uppercase hover:bg-[#e83560] transition-colors"
        >
          PLACE ORDER
        </Link>
      </div>
    </div>
  );
}
