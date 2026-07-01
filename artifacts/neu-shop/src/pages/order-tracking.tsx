import { Link } from "wouter";
import {
  CheckCircle2,
  ChevronRight,
  Clock3,
  Home,
  MapPin,
  PackageCheck,
  Phone,
  RefreshCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";

const ORDER_ID = "TW-2026-0701";

const TRACKING_STEPS = [
  {
    title: "Order Confirmed",
    time: "Today, 05:10 PM",
    body: "Payment and address verified. Your Trend Wave order is locked.",
    icon: <CheckCircle2 className="w-5 h-5" />,
    done: true,
  },
  {
    title: "Packed",
    time: "Today, 08:30 PM",
    body: "Items are being quality checked and packed at the warehouse.",
    icon: <PackageCheck className="w-5 h-5" />,
    done: true,
  },
  {
    title: "Out for Delivery",
    time: "Tomorrow",
    body: "Delivery partner will share live updates before arrival.",
    icon: <Truck className="w-5 h-5" />,
    done: false,
  },
  {
    title: "Delivered",
    time: "Expected in 2-4 business days",
    body: "Easy returns stay active after delivery.",
    icon: <Home className="w-5 h-5" />,
    done: false,
  },
];

export default function OrderTracking() {
  return (
    <div className="min-h-[100dvh] bg-[#F5F5F6]">
      <div className="bg-[#080808] text-white">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-7 md:py-11">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
            <div>
              <div className="flex items-center gap-1 text-xs text-white/55 mb-4">
                <Link href="/" className="hover:text-white">Home</Link>
                <ChevronRight className="w-3 h-3" />
                <span>Order Tracking</span>
              </div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.35em] text-[#FF3F6C] mb-2">Live Demo Tracking</p>
              <h1 className="text-3xl md:text-5xl font-black uppercase leading-tight">Track Your <span className="text-[#FF3F6C]">Order</span></h1>
              <p className="text-white/65 mt-3 max-w-xl text-sm md:text-base">
                Order confirmed ho gaya hai. Yahan packing, shipment aur delivery status clean timeline me dikhega.
              </p>
            </div>
            <div className="bg-white/8 border border-white/12 px-5 py-4 rounded-sm min-w-[230px]">
              <div className="text-[10px] uppercase tracking-[0.25em] text-white/45 font-bold">Order ID</div>
              <div className="text-xl font-black mt-1">{ORDER_ID}</div>
              <div className="mt-3 inline-flex items-center gap-2 text-xs font-extrabold text-[#03A685]">
                <span className="h-2 w-2 rounded-full bg-[#03A685] animate-pulse" />
                Confirmed
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-6 md:py-9">
        <div className="grid lg:grid-cols-[1fr_360px] gap-5 md:gap-7">
          <section className="bg-white border rounded-sm overflow-hidden">
            <div className="p-5 md:p-6 border-b flex items-center justify-between gap-4">
              <div>
                <h2 className="font-black text-xl md:text-2xl uppercase text-[#282C3F]">Delivery Timeline</h2>
                <p className="text-sm text-[#696B79] mt-1">Estimated delivery: <span className="font-bold text-[#282C3F]">2-4 business days</span></p>
              </div>
              <div className="hidden sm:flex h-11 w-11 items-center justify-center bg-[#FFF0F3] text-[#FF3F6C] rounded-sm">
                <Truck className="w-6 h-6" />
              </div>
            </div>

            <div className="p-5 md:p-6">
              {TRACKING_STEPS.map((step, index) => (
                <div key={step.title} className="relative flex gap-4 pb-7 last:pb-0">
                  {index < TRACKING_STEPS.length - 1 && (
                    <div className={`absolute left-[19px] top-10 h-[calc(100%-40px)] w-0.5 ${step.done ? "bg-[#03A685]" : "bg-gray-200"}`} />
                  )}
                  <div className={`relative z-10 h-10 w-10 shrink-0 rounded-full flex items-center justify-center border-2 ${step.done ? "bg-[#03A685] border-[#03A685] text-white" : "bg-white border-gray-200 text-[#696B79]"}`}>
                    {step.icon}
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-extrabold text-[#282C3F] uppercase text-sm md:text-base">{step.title}</h3>
                      {!step.done && <span className="text-[10px] font-extrabold uppercase text-[#FF3F6C] bg-[#FFF0F3] px-2 py-1 rounded-sm">Upcoming</span>}
                    </div>
                    <p className="text-xs font-bold text-[#696B79] mt-1">{step.time}</p>
                    <p className="text-sm text-[#696B79] mt-2">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="space-y-4">
            <div className="bg-white border rounded-sm p-5">
              <h3 className="font-black uppercase text-[#282C3F] mb-4">Delivery Details</h3>
              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-[#FF3F6C] shrink-0" />
                  <div>
                    <div className="font-extrabold text-[#282C3F]">Mumbai - 400001</div>
                    <div className="text-[#696B79]">Demo address saved for checkout preview.</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Clock3 className="w-5 h-5 text-[#FF3F6C] shrink-0" />
                  <div>
                    <div className="font-extrabold text-[#282C3F]">Arriving Soon</div>
                    <div className="text-[#696B79]">Delivery window updates after shipment scan.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#080808] text-white rounded-sm p-5 overflow-hidden relative">
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#FF3F6C]/25 blur-2xl" />
              <h3 className="relative font-black uppercase mb-4">Need Help?</h3>
              <div className="relative grid gap-2">
                <button className="flex items-center gap-2 bg-white text-[#282C3F] px-4 py-3 rounded-sm text-xs font-extrabold uppercase">
                  <Phone className="w-4 h-4" /> Contact Support
                </button>
                <button className="flex items-center gap-2 border border-white/20 px-4 py-3 rounded-sm text-xs font-extrabold uppercase">
                  <RefreshCcw className="w-4 h-4" /> Return Policy
                </button>
                <button className="flex items-center gap-2 border border-white/20 px-4 py-3 rounded-sm text-xs font-extrabold uppercase">
                  <ShieldCheck className="w-4 h-4" /> Secure Order
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
