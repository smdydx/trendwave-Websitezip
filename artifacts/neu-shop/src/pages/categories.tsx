import React from "react";
import { Link } from "wouter";
import { useListCategories } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Categories() {
  const { data: categories, isLoading } = useListCategories();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-serif mb-8 text-center md:text-left">All Categories</h1>
      
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <Skeleton className="w-full aspect-square rounded-full" />
              <Skeleton className="w-24 h-5" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-8">
          {categories?.map((category) => (
            <Link 
              key={category.id} 
              href={`/products?categoryId=${category.id}`} 
              className="group flex flex-col items-center gap-4 bg-muted/20 p-6 rounded-3xl hover:bg-primary/5 transition-colors border border-transparent hover:border-primary/20"
            >
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden bg-background shadow-sm border-4 border-transparent group-hover:border-primary/20 transition-all duration-300">
                <img 
                  src={category.imageUrl || `https://placehold.co/400x400/E6DEFF/8800EC?text=${encodeURIComponent(category.name)}`} 
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="text-center">
                <h3 className="font-bold font-serif text-lg group-hover:text-primary transition-colors">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.productCount} Products</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
