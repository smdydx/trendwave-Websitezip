import type { Cart, CartItem, Product } from "@workspace/api-client-react";

const CART_KEY = "neu_demo_cart";
const WISHLIST_KEY = "neu_demo_wishlist";
const USER_KEY = "neu_demo_user";
const EVENT_NAME = "neu-demo-store-change";
let cachedCartRaw: string | null = null;
let cachedCart: Cart | null = null;
let cachedWishlistRaw: string | null = null;
let cachedWishlistIds: number[] = [];
let cachedWishlistProductsRaw: string | null = null;
let cachedWishlistProducts: Product[] = [];
let cachedUserRaw: string | null = null;
let cachedUser: DemoUser | null = null;

export const demoCredentials = {
  email: "demo@trendwave.com",
  password: "demo123",
};

export type DemoUser = {
  name: string;
  email: string;
};

export const demoProducts: Product[] = [
  {
    id: 9001,
    name: "Premium Oversized Streetwear Tee",
    price: 799,
    originalPrice: 1499,
    discount: 47,
    imageUrl: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500&q=80&auto=format&fit=crop",
    rating: 4.4,
    reviewCount: 1280,
    categoryId: 2,
    categoryName: "Fashion",
    brand: "ROADSTER",
    tags: "fashion,deal",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: 9002,
    name: "Classic Court Sneakers",
    price: 1299,
    originalPrice: 2599,
    discount: 50,
    imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80&auto=format&fit=crop",
    rating: 4.6,
    reviewCount: 2140,
    categoryId: 7,
    categoryName: "Footwear",
    brand: "BATA",
    tags: "footwear,sneakers",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: 9003,
    name: "Wireless Bass Headphones",
    price: 1899,
    originalPrice: 3999,
    discount: 53,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80&auto=format&fit=crop",
    rating: 4.5,
    reviewCount: 956,
    categoryId: 1,
    categoryName: "Electronics",
    brand: "NEU TECH",
    tags: "audio,electronics",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: 9004,
    name: "Daily Glow Skincare Kit",
    price: 649,
    originalPrice: 1299,
    discount: 50,
    imageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80&auto=format&fit=crop",
    rating: 4.3,
    reviewCount: 740,
    categoryId: 4,
    categoryName: "Beauty",
    brand: "PLUM",
    tags: "beauty,skincare",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: 9005,
    name: "Athletic Training Shoes",
    price: 2199,
    originalPrice: 4499,
    discount: 51,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&auto=format&fit=crop",
    rating: 4.7,
    reviewCount: 1760,
    categoryId: 5,
    categoryName: "Sports",
    brand: "PUMA",
    tags: "sports,shoes",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: 9006,
    name: "Minimal Gold Bracelet",
    price: 499,
    originalPrice: 999,
    discount: 50,
    imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80&auto=format&fit=crop",
    rating: 4.2,
    reviewCount: 420,
    categoryId: 2,
    categoryName: "Accessories",
    brand: "STUDIO",
    tags: "accessories",
    isFeatured: true,
    isNew: false,
    inStock: true,
  },
  {
    id: 9011,
    name: "New Season Linen Shirt",
    price: 999,
    originalPrice: 1899,
    discount: 47,
    imageUrl: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&q=80&auto=format&fit=crop",
    rating: 4.4,
    reviewCount: 638,
    categoryId: 2,
    categoryName: "Fashion",
    brand: "LEVI'S",
    tags: "new,fashion",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: 9012,
    name: "Smartphone Pro Max Case",
    price: 399,
    originalPrice: 799,
    discount: 50,
    imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=80&auto=format&fit=crop",
    rating: 4.1,
    reviewCount: 310,
    categoryId: 8,
    categoryName: "Mobiles",
    brand: "NEU MOBILE",
    tags: "mobile,new",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: 9013,
    name: "Soft Touch Home Cushion Set",
    price: 899,
    originalPrice: 1699,
    discount: 47,
    imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80&auto=format&fit=crop",
    rating: 4.5,
    reviewCount: 520,
    categoryId: 3,
    categoryName: "Home & Kitchen",
    brand: "HOME EDIT",
    tags: "home,new",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: 9014,
    name: "Matte Finish Makeup Palette",
    price: 749,
    originalPrice: 1499,
    discount: 50,
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&q=80&auto=format&fit=crop",
    rating: 4.6,
    reviewCount: 880,
    categoryId: 4,
    categoryName: "Beauty",
    brand: "MAYBELLINE",
    tags: "beauty,new",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: 9015,
    name: "Running Performance Jacket",
    price: 1599,
    originalPrice: 2999,
    discount: 47,
    imageUrl: "https://images.unsplash.com/photo-1526401281623-18a4ce85d95d?w=500&q=80&auto=format&fit=crop",
    rating: 4.4,
    reviewCount: 490,
    categoryId: 5,
    categoryName: "Sports",
    brand: "ACTIVE",
    tags: "sports,new",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
  {
    id: 9016,
    name: "Desk Audio Bluetooth Speaker",
    price: 1299,
    originalPrice: 2499,
    discount: 48,
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80&auto=format&fit=crop",
    rating: 4.3,
    reviewCount: 365,
    categoryId: 1,
    categoryName: "Electronics",
    brand: "SONIC",
    tags: "electronics,new",
    isFeatured: false,
    isNew: true,
    inStock: true,
  },
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function subscribeDemoStore(listener: () => void) {
  window.addEventListener(EVENT_NAME, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(EVENT_NAME, listener);
    window.removeEventListener("storage", listener);
  };
}

export function getDemoProduct(id: number) {
  return demoProducts.find((product) => product.id === id) ?? null;
}

export function getDemoCart(): Cart {
  const raw = localStorage.getItem(CART_KEY) ?? "[]";
  if (cachedCart && cachedCartRaw === raw) return cachedCart;
  const items = readJson<CartItem[]>(CART_KEY, []);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal >= 2000 ? Math.round(subtotal * 0.1) : 0;
  cachedCartRaw = raw;
  cachedCart = {
    sessionId: "demo-session",
    items,
    subtotal,
    discount,
    total: Math.max(0, subtotal - discount),
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
  };
  return cachedCart;
}

export function addDemoCartItem(product: Product, quantity = 1) {
  const items = readJson<CartItem[]>(CART_KEY, []);
  const existing = items.find((item) => item.productId === product.id);
  const next = existing
    ? items.map((item) =>
        item.productId === product.id
          ? { ...item, quantity: Math.min(9, item.quantity + quantity) }
          : item,
      )
    : [
        ...items,
        {
          id: Date.now(),
          productId: product.id,
          productName: product.name,
          imageUrl: product.imageUrl,
          price: product.price,
          quantity,
        },
      ];
  writeJson(CART_KEY, next);
}

export function updateDemoCartItem(itemId: number, quantity: number) {
  const items = readJson<CartItem[]>(CART_KEY, []);
  writeJson(
    CART_KEY,
    items.map((item) => (item.id === itemId ? { ...item, quantity } : item)),
  );
}

export function removeDemoCartItem(itemId: number) {
  writeJson(
    CART_KEY,
    readJson<CartItem[]>(CART_KEY, []).filter((item) => item.id !== itemId),
  );
}

export function clearDemoCart() {
  writeJson(CART_KEY, []);
}

export function getDemoWishlistIds() {
  const raw = localStorage.getItem(WISHLIST_KEY) ?? "[]";
  if (cachedWishlistRaw === raw) return cachedWishlistIds;
  cachedWishlistRaw = raw;
  cachedWishlistIds = readJson<number[]>(WISHLIST_KEY, []);
  return cachedWishlistIds;
}

export function getDemoWishlistProducts() {
  const raw = localStorage.getItem(WISHLIST_KEY) ?? "[]";
  if (cachedWishlistProductsRaw === raw) return cachedWishlistProducts;
  const ids = getDemoWishlistIds();
  cachedWishlistProductsRaw = raw;
  cachedWishlistProducts = demoProducts.filter((product) => ids.includes(product.id));
  return cachedWishlistProducts;
}

export function toggleDemoWishlist(product: Product) {
  const ids = getDemoWishlistIds();
  const next = ids.includes(product.id)
    ? ids.filter((id) => id !== product.id)
    : [...ids, product.id];
  writeJson(WISHLIST_KEY, next);
  return next.includes(product.id);
}

export function getDemoUser() {
  const raw = localStorage.getItem(USER_KEY);
  if (cachedUserRaw === raw) return cachedUser;
  cachedUserRaw = raw;
  cachedUser = readJson<DemoUser | null>(USER_KEY, null);
  return cachedUser;
}

export function setDemoUser(user: DemoUser | null) {
  if (user) {
    writeJson(USER_KEY, user);
  } else {
    localStorage.removeItem(USER_KEY);
    window.dispatchEvent(new Event(EVENT_NAME));
  }
}
