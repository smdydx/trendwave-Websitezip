import React from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, Search, User, Menu, Home, Grid } from "lucide-react";
import { useGetCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { getSessionId } from "@/lib/session";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const sessionId = getSessionId();
  const { data: cart } = useGetCart(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetCartQueryKey({ sessionId }) } }
  );

  const itemCount = cart?.itemCount || 0;

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold font-serif text-xl">
                N
              </div>
              <span className="font-serif font-bold text-2xl text-primary hidden sm:block">
                NeuShop
              </span>
            </Link>
          </div>

          <div className="flex-1 max-w-xl hidden md:flex relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="w-full h-10 pl-10 pr-4 rounded-full bg-muted/50 border border-transparent focus:bg-white focus:border-primary/30 focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setLocation(`/products?search=${e.currentTarget.value}`);
                }
              }}
            />
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Search className="w-5 h-5" />
            </Button>
            
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-primary text-[10px] font-bold text-white flex items-center justify-center animate-in zoom-in">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>

            <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-16 md:pb-0">{children}</main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex items-center justify-around h-16 px-2 z-50">
        <Link href="/" className={`flex flex-col items-center gap-1 p-2 ${location === "/" ? "text-primary" : "text-muted-foreground"}`}>
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <Link href="/categories" className={`flex flex-col items-center gap-1 p-2 ${location === "/categories" ? "text-primary" : "text-muted-foreground"}`}>
          <Grid className="w-5 h-5" />
          <span className="text-[10px] font-medium">Categories</span>
        </Link>
        <Link href="/products" className={`flex flex-col items-center gap-1 p-2 ${location === "/products" ? "text-primary" : "text-muted-foreground"}`}>
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-medium">Explore</span>
        </Link>
        <button className="flex flex-col items-center gap-1 p-2 text-muted-foreground">
          <User className="w-5 h-5" />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </nav>
      
      {/* Footer */}
      <footer className="hidden md:block bg-muted/30 border-t py-12 mt-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold font-serif text-xl">
                N
              </div>
              <span className="font-serif font-bold text-2xl text-primary">NeuShop</span>
            </div>
            <p className="text-sm text-muted-foreground">
              India's most modern shopping super-app. Confident, clean, and alive.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 font-serif">Online Shopping</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Men</li>
              <li>Women</li>
              <li>Kids</li>
              <li>Home & Living</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 font-serif">Useful Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Blog</li>
              <li>Careers</li>
              <li>Site Map</li>
              <li>Corporate Information</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 font-serif">Experience NeuShop App</h4>
            <div className="flex gap-2">
              <div className="bg-foreground text-background px-3 py-1 rounded text-xs cursor-pointer hover:bg-primary transition-colors">App Store</div>
              <div className="bg-foreground text-background px-3 py-1 rounded text-xs cursor-pointer hover:bg-primary transition-colors">Google Play</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
