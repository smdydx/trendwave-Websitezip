import React, { useState } from "react";
import { useParams, Link } from "wouter";
import {
  useGetProduct,
  getGetProductQueryKey,
} from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Star, ShoppingBag, Heart, ChevronRight, Share2, Truck, Ruler, RotateCcw, ShieldCheck, Zap, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { addDemoCartItem, getDemoProduct, toggleDemoWishlist } from "@/lib/demo-store";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const DEFAULT_REVIEWS = [
  { name: "Priya S.", rating: 5, text: "Absolutely loved the quality! Exactly as described.", date: "2 days ago" },
  { name: "Rahul M.", rating: 4, text: "Great product, fast delivery. Sizing is accurate.", date: "1 week ago" },
  { name: "Ananya K.", rating: 5, text: "Premium quality, totally worth the price!", date: "2 weeks ago" },
];

export default function ProductDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0");
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [pincode, setPincode] = useState("");
  const [activeTab, setActiveTab] = useState<"details" | "ratings">("details");
  const [reviewName, setReviewName] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
  const { toast } = useToast();

  const { data: productData, isLoading } = useGetProduct(id, {
    query: { enabled: !!id, queryKey: getGetProductQueryKey(id) },
  });
  const product = productData && typeof productData === "object" && "id" in productData ? productData : getDemoProduct(id);

  const handleAddToCart = () => {
    if (!product) return;
    addDemoCartItem(product);
    toast({ title: "Added to Bag", description: `${product.name} added to your bag.` });
  };

  const handleWishlist = () => {
    if (!product) return;
    const added = toggleDemoWishlist(product);
    toast({
      title: added ? "Added to Wishlist" : "Removed from Wishlist",
      description: product.name,
    });
  };

  const handleSendReview = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = reviewComment.trim();
    if (!text) {
      toast({ title: "Review comment required", description: "Please write a short comment before sending." });
      return;
    }

    setReviews((current) => [
      {
        name: reviewName.trim() || "Trend Wave Customer",
        rating: reviewRating,
        text,
        date: "Just now",
      },
      ...current,
    ]);
    setReviewName("");
    setReviewComment("");
    setReviewRating(5);
    setActiveTab("ratings");
    toast({ title: "Review sent", description: "Thanks for sharing your product review." });
  };

  if (isLoading) {
    return (
      <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-6">
        <div className="flex flex-col md:flex-row gap-8">
          <Skeleton className="w-full md:w-[45%] aspect-[3/4] rounded-sm" />
          <div className="flex-1 space-y-5 pt-4">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-14 w-full" />
            <Skeleton className="h-14 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center h-[60vh]">
        <h1 className="text-xl font-bold text-[#282C3F] mb-2">Product not found</h1>
        <p className="text-[#696B79] mb-6">This item is currently unavailable.</p>
        <Link href="/products" className="text-[#FF3F6C] font-bold border border-[#FF3F6C] px-6 py-2 rounded hover:bg-[#FF3F6C] hover:text-white transition-colors">
          Browse Products
        </Link>
      </div>
    );
  }

  const discountPct = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : product.discount;

  return (
    <div className="bg-[#F5F5F6] min-h-[100dvh]">
      {/* Breadcrumb */}
      <div className="hidden md:flex items-center gap-1 px-10 py-3 bg-white border-b text-xs text-[#696B79] max-w-screen-2xl mx-auto">
        <Link href="/" className="hover:text-[#FF3F6C]">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/products" className="hover:text-[#FF3F6C]">Products</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#282C3F] font-semibold truncate max-w-xs">{product.name}</span>
      </div>

      <div className="max-w-screen-2xl mx-auto md:px-6 lg:px-10 md:py-6">
        <div className="flex flex-col md:flex-row md:gap-8 lg:gap-12 bg-white">

          {/* ─── LEFT: Image Panel ─── */}
          <div className="md:w-[45%] lg:w-[40%] shrink-0">
            {/* Main image */}
            <div className="relative overflow-hidden bg-[#F5F5F6] aspect-[3/4] group">
              <img
                src={
                  product.imageUrl ||
                  `https://placehold.co/800x1066/F5F5F6/A0A0A0?text=${encodeURIComponent(product.name)}`
                }
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80&auto=format&fit=crop";
                }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Top-right action buttons */}
              <div className="absolute top-4 right-4 flex flex-col gap-3">
                <button className="w-10 h-10 bg-white/95 rounded-full flex items-center justify-center shadow-md hover:text-[#FF3F6C] transition-colors">
                  <Share2 className="w-4.5 h-4.5" />
                </button>
                <button className="w-10 h-10 bg-white/95 rounded-full flex items-center justify-center shadow-md hover:text-[#FF3F6C] transition-colors">
                  <Heart className="w-4.5 h-4.5" />
                </button>
              </div>
              {/* Discount badge */}
              {discountPct && (
                <div className="absolute top-4 left-4 bg-[#FF3F6C] text-white text-xs font-extrabold px-2 py-1 rounded-sm">
                  {discountPct}% OFF
                </div>
              )}
              {/* Rating */}
              {product.rating && (
                <div className="absolute bottom-4 left-4 bg-white/95 px-2.5 py-1 rounded flex items-center gap-1 font-bold text-sm shadow-md">
                  {product.rating} <Star className="w-3.5 h-3.5 fill-[#03A685] text-[#03A685]" />
                  <span className="text-[#696B79] font-normal text-xs border-l pl-2 ml-1">
                    {product.reviewCount || "2.1K"} Ratings
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail strip */}
            <div className="hidden md:flex gap-2 p-3 bg-white border-t overflow-x-auto">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-16 h-20 shrink-0 border-2 border-transparent hover:border-[#FF3F6C] cursor-pointer overflow-hidden rounded-sm transition-colors">
                  <img
                    src={product.imageUrl || `https://placehold.co/64x80/F5F5F6/A0A0A0?text=${i}`}
                    alt={`view ${i}`}
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=160&q=80&auto=format&fit=crop";
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ─── RIGHT: Product Details ─── */}
          <div className="flex-1 px-4 md:px-0 py-4 md:py-6 flex flex-col gap-5">

            {/* Brand & Name */}
            <div>
              <h1 className="font-extrabold text-xl md:text-2xl text-[#282C3F] mb-1">
                {product.brand || "Trend Wave Brand"}
              </h1>
              <h2 className="text-base md:text-lg text-[#696B79] leading-snug">
                {product.name}
              </h2>
              {product.rating && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1 bg-[#03A685] text-white text-xs font-bold px-2 py-0.5 rounded-sm">
                    {product.rating} <Star className="w-3 h-3 fill-white" />
                  </div>
                  <span className="text-xs text-[#696B79]">{product.reviewCount || "2,134"} ratings & {Math.floor((product.reviewCount || 100) / 10)} reviews</span>
                </div>
              )}
            </div>

            {/* Price */}
            <div className="border-t border-b border-gray-100 py-4">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-2xl md:text-3xl font-extrabold text-[#282C3F]">₹{product.price.toLocaleString()}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-lg text-[#696B79] line-through">₹{product.originalPrice.toLocaleString()}</span>
                    <span className="text-base font-extrabold text-[#FF3F6C]">({discountPct}% OFF)</span>
                  </>
                )}
              </div>
              <p className="text-xs text-[#03A685] font-semibold mt-1">inclusive of all taxes</p>
            </div>

            {/* Size Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-sm uppercase tracking-wide text-[#282C3F]">Select Size</h3>
                <button className="text-[#FF3F6C] text-sm font-bold flex items-center gap-1 hover:underline">
                  <Ruler className="w-4 h-4" /> Size Chart
                </button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-all ${
                      selectedSize === size
                        ? "border-[#FF3F6C] text-[#FF3F6C] bg-[#FFF0F3]"
                        : "border-gray-300 text-[#282C3F] hover:border-[#282C3F]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 bg-[#FF3F6C] text-white font-extrabold py-4 rounded flex items-center justify-center gap-2 uppercase tracking-wide text-sm hover:bg-[#e83560] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-5 h-5" />
                {product.inStock ? "Add to Bag" : "Out of Stock"}
              </button>
              <button
                onClick={handleWishlist}
                className="flex-1 border-2 border-[#282C3F] text-[#282C3F] font-extrabold py-4 rounded flex items-center justify-center gap-2 uppercase tracking-wide text-sm hover:bg-gray-50 transition-colors"
              >
                <Heart className="w-5 h-5" />
                Wishlist
              </button>
            </div>

            {/* Fast delivery badge */}
            <div className="flex items-center gap-2 text-sm text-[#282C3F] bg-gray-50 rounded-sm px-3 py-2.5 border border-gray-100">
              <Zap className="w-4 h-4 text-yellow-500 shrink-0" />
              <span><span className="font-bold">Lightning Fast Delivery</span> — Order now, get it by tomorrow</span>
            </div>

            {/* Delivery Check */}
            <div className="border border-gray-200 rounded-sm p-4">
              <h3 className="font-extrabold text-sm uppercase tracking-wide text-[#282C3F] mb-3 flex items-center gap-2">
                <Truck className="w-4 h-4" /> Delivery Options
              </h3>
              <div className="flex border border-gray-300 rounded overflow-hidden mb-3">
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter pincode"
                  maxLength={6}
                  className="flex-1 px-3 py-2.5 outline-none text-sm text-[#282C3F]"
                />
                <button className="bg-white text-[#FF3F6C] font-bold px-4 text-sm border-l border-gray-300 hover:bg-gray-50">
                  Check
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-[#696B79]">
                <span className="flex items-center gap-1"><RotateCcw className="w-3 h-3" /> Easy 30 day returns</span>
                <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> 100% Genuine product</span>
              </div>
            </div>

            {/* Product Details / Ratings Tabs */}
            <div className="border border-gray-200 rounded-sm">
              <div className="flex border-b">
                {(["details", "ratings"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 text-sm font-extrabold uppercase tracking-wide transition-colors ${
                      activeTab === tab
                        ? "text-[#FF3F6C] border-b-2 border-[#FF3F6C]"
                        : "text-[#696B79] hover:text-[#282C3F]"
                    }`}
                  >
                    {tab === "details" ? "Product Details" : "Ratings & Reviews"}
                  </button>
                ))}
              </div>
              <div className="p-4">
                {activeTab === "details" ? (
                  <div>
                    <p className="text-sm text-[#696B79] leading-relaxed mb-4">
                      {product.description ||
                        "Premium quality merchandise from our exclusive collection. Designed for comfort and style, this piece combines modern aesthetics with everyday functionality."}
                    </p>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                      {[
                        ["Brand", product.brand || "Trend Wave"],
                        ["Category", product.categoryName || "Fashion"],
                        ["Stock", product.inStock ? "In Stock" : "Out of Stock"],
                        ["Material", "Premium Fabric"],
                        ["Fit Type", "Regular Fit"],
                        ["Country of Origin", "India"],
                      ].map(([label, val]) => (
                        <div key={label}>
                          <span className="text-[#696B79] text-xs block mb-0.5">{label}</span>
                          <span className="text-[#282C3F] font-semibold">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <form onSubmit={handleSendReview} className="border border-gray-200 rounded-sm p-3 bg-[#F5F5F6] space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <h4 className="font-extrabold text-sm text-[#282C3F]">Write a Review</h4>
                        <div className="flex gap-1" aria-label="Select review rating">
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <button
                              key={rating}
                              type="button"
                              onClick={() => setReviewRating(rating)}
                              className="p-0.5"
                              aria-label={`${rating} star rating`}
                            >
                              <Star className={`w-4 h-4 ${rating <= reviewRating ? "fill-[#03A685] text-[#03A685]" : "text-gray-300"}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                      <input
                        type="text"
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        placeholder="Your name"
                        className="w-full h-10 px-3 bg-white border border-gray-200 rounded-sm outline-none focus:border-[#282C3F] text-sm"
                      />
                      <textarea
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share your review comment"
                        rows={3}
                        className="w-full resize-none px-3 py-2 bg-white border border-gray-200 rounded-sm outline-none focus:border-[#282C3F] text-sm"
                      />
                      <button
                        type="submit"
                        className="w-full bg-[#FF3F6C] text-white font-extrabold py-2.5 rounded-sm flex items-center justify-center gap-2 uppercase tracking-wide text-xs hover:bg-[#e83560] transition-colors"
                      >
                        <Send className="w-4 h-4" />
                        Send Review
                      </button>
                    </form>

                    {reviews.map((r, i) => (
                      <div key={i} className="pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-sm text-[#282C3F]">{r.name}</span>
                          <span className="text-xs text-[#696B79]">{r.date}</span>
                        </div>
                        <div className="flex gap-0.5 mb-1">
                          {Array(5).fill(0).map((_, j) => (
                            <Star key={j} className={`w-3.5 h-3.5 ${j < r.rating ? "fill-[#03A685] text-[#03A685]" : "text-gray-200"}`} />
                          ))}
                        </div>
                        <p className="text-xs text-[#696B79]">{r.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
