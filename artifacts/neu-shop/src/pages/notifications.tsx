import React, { useState } from "react";
import { Link } from "wouter";
import {
  Bell,
  ChevronRight,
  Gift,
  PackageCheck,
  Percent,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
} from "lucide-react";

const TABS = ["All", "Orders", "Offers", "Price Drops", "Account"] as const;

const NOTIFICATIONS = [
  {
    id: 1,
    tab: "Orders",
    title: "Your demo order is ready to track",
    body: "Items added to your bag will appear here with delivery updates, returns and exchange alerts.",
    time: "Just now",
    icon: <PackageCheck className="w-5 h-5" />,
    accent: "#03A685",
    href: "/orders/track",
  },
  {
    id: 2,
    tab: "Offers",
    title: "Extra 10% off unlocked",
    body: "Use code NEUFIRST on checkout. Valid on fashion, beauty and footwear picks.",
    time: "12 min ago",
    icon: <Percent className="w-5 h-5" />,
    accent: "#FF3F6C",
    href: "/products",
  },
  {
    id: 3,
    tab: "Price Drops",
    title: "Sneakers in your wishlist dropped",
    body: "Classic Court Sneakers are now available at a better demo price.",
    time: "38 min ago",
    icon: <Tag className="w-5 h-5" />,
    accent: "#F59E0B",
    href: "/wishlist",
  },
  {
    id: 4,
    tab: "Account",
    title: "Demo profile is protected",
    body: "Your login, wishlist, bag and checkout flows are saved locally for this browser.",
    time: "Today",
    icon: <ShieldCheck className="w-5 h-5" />,
    accent: "#60A5FA",
    href: "/profile",
  },
  {
    id: 5,
    tab: "Orders",
    title: "Free delivery is active",
    body: "All demo orders above Rs. 499 qualify for free delivery and easy returns.",
    time: "Today",
    icon: <Truck className="w-5 h-5" />,
    accent: "#34D399",
    href: "/orders/track",
  },
  {
    id: 6,
    tab: "Offers",
    title: "Trend Wave reward preview",
    body: "Shop more categories to unlock reward-style benefits in the account dashboard.",
    time: "Yesterday",
    icon: <Gift className="w-5 h-5" />,
    accent: "#A78BFA",
    href: "/products",
  },
] as const;

export default function Notifications() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("All");
  const visible =
    activeTab === "All"
      ? NOTIFICATIONS
      : NOTIFICATIONS.filter((item) => item.tab === activeTab);

  return (
    <div className="min-h-[100dvh] bg-[#F5F5F6]">
      <div className="bg-[#080808] text-white">
        <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-7 md:py-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-sm bg-[#FF3F6C] flex items-center justify-center shadow-[0_0_30px_rgba(255,63,108,0.35)]">
              <Bell className="w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#FF3F6C] mb-1">
                Alerts Center
              </p>
              <h1 className="text-2xl md:text-4xl font-black uppercase leading-none">
                Notifications
              </h1>
              <p className="text-white/60 text-sm mt-2">
                Orders, offers, account alerts and wishlist price drops in one place.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-5 md:py-8">
        <div className="bg-white border rounded-sm p-2 mb-5 overflow-x-auto hide-scrollbar">
          <div className="flex gap-2 min-w-max">
            {TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase transition-all ${
                    active
                      ? "bg-[#FF3F6C] text-white shadow-[0_8px_20px_rgba(255,63,108,0.22)]"
                      : "bg-[#F5F5F6] text-[#696B79] hover:text-[#282C3F]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-5 md:gap-8">
          <div className="space-y-3">
            {visible.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="bg-white border rounded-sm p-4 md:p-5 flex gap-4 hover:border-[#FF3F6C]/30 hover:shadow-md transition-all"
              >
                <div
                  className="w-11 h-11 rounded-sm flex items-center justify-center shrink-0"
                  style={{ background: `${item.accent}18`, color: item.accent }}
                >
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-extrabold text-[#282C3F] leading-tight">
                      {item.title}
                    </h2>
                    <span className="text-[11px] text-[#696B79] shrink-0">{item.time}</span>
                  </div>
                  <p className="text-sm text-[#696B79] mt-1 leading-relaxed">{item.body}</p>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#FF3F6C] uppercase">
                    View Details <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <aside className="space-y-4">
            <div className="bg-white border rounded-sm p-5">
              <div className="flex items-center gap-2 text-[#FF3F6C] font-extrabold text-xs uppercase tracking-widest mb-3">
                <Sparkles className="w-4 h-4" /> Smart Filters
              </div>
              <h3 className="text-xl font-extrabold text-[#282C3F]">
                Never miss a <span className="text-[#FF3F6C]">deal</span>
              </h3>
              <p className="text-sm text-[#696B79] mt-2">
                Save products to wishlist and notification cards will highlight price drops and offers.
              </p>
              <Link
                href="/wishlist"
                className="mt-5 flex items-center justify-center gap-2 bg-[#282C3F] text-white font-extrabold text-xs uppercase py-3 rounded-sm"
              >
                Open Wishlist <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-gradient-to-br from-[#FFF0F3] to-white border border-[#FF3F6C]/20 rounded-sm p-5">
              <div className="text-3xl font-black text-[#282C3F]">{NOTIFICATIONS.length}</div>
              <p className="text-sm font-bold text-[#FF3F6C] uppercase mt-1">Demo alerts ready</p>
              <p className="text-xs text-[#696B79] mt-2">
                This page is fully frontend-driven, so it works without the API server.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
