import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  useGetCart, 
  getGetCartQueryKey,
  useCreateOrder
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getSessionId } from "@/lib/session";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { CheckCircle2, ArrowLeft } from "lucide-react";

const checkoutSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  address: z.string().min(5, { message: "Address is required." }),
  city: z.string().min(2, { message: "City is required." }),
  pincode: z.string().min(6, { message: "Valid pincode is required." }),
});

export default function Checkout() {
  const [, setLocation] = useLocation();
  const sessionId = getSessionId();
  const queryClient = useQueryClient();
  const createOrder = useCreateOrder();
  
  const [isSuccess, setIsSuccess] = useState(false);

  const { data: cart, isLoading } = useGetCart(
    { sessionId },
    { query: { enabled: !!sessionId, queryKey: getGetCartQueryKey({ sessionId }) } }
  );

  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      pincode: "",
    },
  });

  const onSubmit = (values: z.infer<typeof checkoutSchema>) => {
    createOrder.mutate(
      { 
        data: { 
          sessionId, 
          ...values 
        } 
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) });
          setIsSuccess(true);
        }
      }
    );
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold font-serif mb-4">Order Confirmed!</h1>
        <p className="text-muted-foreground max-w-md mb-8 text-lg">
          Thank you for shopping with NeuShop. Your order has been placed successfully and will be delivered soon.
        </p>
        <Link href="/">
          <Button size="lg" className="rounded-full px-8 font-bold">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="w-48 h-8 mb-8" />
        <div className="flex flex-col lg:flex-row gap-8">
          <Skeleton className="w-full lg:w-2/3 h-[500px] rounded-3xl" />
          <Skeleton className="w-full lg:w-1/3 h-64 rounded-3xl" />
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    setLocation("/cart");
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/cart" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Cart
      </Link>
      
      <h1 className="text-3xl font-bold font-serif mb-8">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Delivery Form */}
        <div className="w-full lg:w-2/3">
          <div className="bg-card border rounded-3xl p-6 md:p-8">
            <h2 className="text-xl font-bold font-serif mb-6">Delivery Information</h2>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} className="rounded-xl bg-muted/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" {...field} className="rounded-xl bg-muted/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91 9876543210" {...field} className="rounded-xl bg-muted/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="pincode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Pincode</FormLabel>
                        <FormControl>
                          <Input placeholder="400001" {...field} className="rounded-xl bg-muted/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Street Address</FormLabel>
                      <FormControl>
                        <Input placeholder="House/Flat No., Building Name, Street" {...field} className="rounded-xl bg-muted/50" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>City</FormLabel>
                      <FormControl>
                        <Input placeholder="Mumbai" {...field} className="rounded-xl bg-muted/50" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full h-14 rounded-full text-lg font-bold bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all mt-8"
                  disabled={createOrder.isPending}
                >
                  {createOrder.isPending ? "Processing..." : `Place Order (₹${cart.total.toLocaleString()})`}
                </Button>
              </form>
            </Form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <div className="bg-muted/30 border rounded-3xl p-6 lg:p-8 sticky top-24">
            <h2 className="text-xl font-bold font-serif mb-6">In Your Cart</h2>
            
            <div className="space-y-4 mb-6">
              {cart.items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0 border">
                    <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="font-bold text-sm line-clamp-1">{item.productName}</h4>
                    <div className="text-sm text-muted-foreground">Qty: {item.quantity}</div>
                    <div className="font-bold text-sm">₹{item.price.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="w-full h-px bg-border mb-6"></div>
            
            <div className="space-y-3 mb-6 text-sm font-medium">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="text-foreground">₹{cart.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>
            </div>
            
            <div className="w-full h-px bg-border mb-6"></div>
            
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold">Total to Pay</span>
              <span className="text-2xl font-bold text-primary">₹{cart.total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
