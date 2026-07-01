import type { ReactNode } from "react";
import { Link } from "wouter";
import {
  BriefcaseBusiness,
  CalendarDays,
  ChevronRight,
  CreditCard,
  Download,
  FileText,
  Headphones,
  Info,
  Map,
  MessageCircle,
  Newspaper,
  PackageCheck,
  PlayCircle,
  Phone,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";

type FooterPageData = {
  title: string;
  eyebrow: string;
  description: string;
  icon: ReactNode;
  points: string[];
  cta?: { label: string; href: string };
};

const page = (
  title: string,
  eyebrow: string,
  description: string,
  icon: ReactNode,
  points: string[],
  cta: FooterPageData["cta"] = { label: "Shop Now", href: "/products" },
): FooterPageData => ({ title, eyebrow, description, icon, points, cta });

export const FOOTER_PAGES: Record<string, FooterPageData> = {
  men: page("Men", "Online Shopping", "Explore menswear, footwear, accessories and everyday essentials curated for modern wardrobes.", <ShoppingBag className="w-7 h-7" />, ["T-shirts, shirts, denim and activewear", "Sneakers, sandals and formal shoes", "Seasonal offers from premium demo brands"]),
  women: page("Women", "Online Shopping", "Discover fashion, beauty, footwear and accessories with Trend Wave style-first shopping.", <ShoppingBag className="w-7 h-7" />, ["Western wear, Indian wear and occasion edits", "Beauty, handbags and jewellery picks", "Fresh drops with wishlist price alerts"]),
  kids: page("Kids", "Online Shopping", "Shop demo kidswear collections for daily comfort, festive edits and school-ready looks.", <Users className="w-7 h-7" />, ["Boys, girls and infant essentials", "Soft fabrics and playful prints", "Easy checkout and returns preview"]),
  "home-living": page("Home & Living", "Online Shopping", "Refresh your space with bedding, decor, kitchen and furniture-inspired shopping collections.", <ShoppingBag className="w-7 h-7" />, ["Bed, bath and soft furnishing ideas", "Decor accents and room refresh picks", "Curated home deals in one place"]),
  beauty: page("Beauty", "Online Shopping", "Browse skincare, makeup, hair care and fragrance essentials from demo premium brands.", <Sparkles className="w-7 h-7" />, ["Daily skincare and glow kits", "Makeup, hair care and fragrance edits", "Combo deals and reward-style benefits"]),
  electronics: page("Electronics", "Online Shopping", "Find phones, laptops, audio, cameras and accessories in a simple ecommerce flow.", <Smartphone className="w-7 h-7" />, ["Mobiles, laptops and tablets", "Audio, cameras and smart accessories", "Secure checkout preview"]),
  sports: page("Sports", "Online Shopping", "Shop activewear, fitness gear and sports essentials built for repeat browsing.", <ShoppingBag className="w-7 h-7" />, ["Fitness, yoga and training picks", "Team sports and racket sports collections", "Comfort-focused activewear edits"]),

  blog: page("Blog", "Quick Links", "Read Trend Wave stories, styling ideas, shopping guides and seasonal shopping inspiration.", <Newspaper className="w-7 h-7" />, ["Trend reports and editor picks", "Shopping guides for every category", "New drops and offer roundups"], { label: "Explore Products", href: "/products" }),
  careers: page("Careers", "Quick Links", "See demo career information for retail, design, technology and customer experience roles.", <BriefcaseBusiness className="w-7 h-7" />, ["Retail operations and support roles", "Product, design and engineering teams", "Growth-focused workplace culture"], { label: "Contact Team", href: "/contact-us" }),
  "site-map": page("Site Map", "Quick Links", "Quickly jump to the main Trend Wave areas and discover every major shopping flow.", <Map className="w-7 h-7" />, ["Home, products and category browsing", "Wishlist, cart and checkout flows", "Profile, notifications and order tracking"], { label: "Open Categories", href: "/categories" }),
  "corporate-info": page("Corporate Info", "Quick Links", "Learn about Trend Wave's premium shopping experience, brand promise and demo ecommerce platform.", <Info className="w-7 h-7" />, ["Premium shopping across lifestyle categories", "Local demo storage for cart and wishlist", "Fast, responsive frontend experience"], { label: "Go Home", href: "/" }),
  press: page("Press", "Quick Links", "Find press-style updates, announcements and brand notes for Trend Wave.", <Newspaper className="w-7 h-7" />, ["Brand announcements", "Shopping trend notes", "Media and partnership preview"], { label: "View Blog", href: "/blog" }),

  "contact-us": page("Contact Us", "Customer Help", "Get help with orders, returns, delivery, payments and account-related questions.", <Phone className="w-7 h-7" />, ["Support available for demo order flows", "Help with checkout, wishlist and profile pages", "Quick links to policies and tracking"], { label: "Track Order", href: "/orders/track" }),
  faq: page("FAQ", "Customer Help", "Answers to common shopping, payment, delivery and return questions.", <Headphones className="w-7 h-7" />, ["How demo login and checkout work", "Where wishlist and cart are stored", "How order tracking updates are shown"], { label: "Contact Support", href: "/contact-us" }),
  "shipping-info": page("Shipping Info", "Customer Help", "Understand delivery timelines, shipping fees and service availability preview.", <Truck className="w-7 h-7" />, ["Free delivery above Rs. 499", "Estimated delivery in 2-4 business days", "Tracking updates after order confirmation"], { label: "Track Order", href: "/orders/track" }),
  "easy-returns": page("Easy Returns", "Customer Help", "Review return and exchange options designed for a smooth shopping experience.", <PackageCheck className="w-7 h-7" />, ["Hassle-free return preview", "Exchange and refund information", "Support help for order issues"], { label: "View Policies", href: "/terms-of-use" }),

  "privacy-policy": page("Privacy Policy", "Policies", "See how Trend Wave demo data is handled in this local frontend experience.", <ShieldCheck className="w-7 h-7" />, ["Cart, wishlist and profile are saved locally", "No real payment is processed in the demo", "User controls browser-stored data"], { label: "Open Profile", href: "/profile" }),
  "terms-of-use": page("Terms of Use", "Policies", "Review the demo usage terms for shopping flows, content and local app behavior.", <FileText className="w-7 h-7" />, ["Demo ecommerce experience only", "Product and order data are sample records", "Use flows for preview and testing"], { label: "Shop Products", href: "/products" }),
  "cookie-policy": page("Cookie Policy", "Policies", "Learn how local browser storage supports cart, wishlist and demo login behavior.", <FileText className="w-7 h-7" />, ["Local storage powers demo state", "No third-party checkout processing", "Clear browser data to reset demo state"], { label: "Open Wishlist", href: "/wishlist" }),
  "grievance-officer": page("Grievance Officer", "Policies", "Find the demo grievance contact page for policy, order and account concerns.", <Headphones className="w-7 h-7" />, ["Raise policy-related questions", "Get support for demo account flows", "Escalate order and delivery issues"], { label: "Contact Us", href: "/contact-us" }),

  "app-store": page("App Store", "Download App", "Preview the Trend Wave mobile app download page for iOS shoppers.", <Smartphone className="w-7 h-7" />, ["Wishlist and bag on mobile", "Order tracking notifications", "Fast shopping for daily drops"], { label: "Shop Mobile Deals", href: "/products" }),
  "google-play": page("Google Play", "Download App", "Preview the Android app download page for Trend Wave shoppers.", <Smartphone className="w-7 h-7" />, ["Mobile-first shopping experience", "Price alerts and offers", "Secure demo checkout"], { label: "Browse Categories", href: "/categories" }),
  instagram: page("Instagram", "Social", "Follow Trend Wave style stories, drops and offer edits in a social-style preview page.", <Sparkles className="w-7 h-7" />, ["Daily style inspiration", "Deal reveals and product edits", "Creator-style shopping highlights"], { label: "View Style Stories", href: "/" }),
  facebook: page("Facebook", "Social", "Catch community updates, announcements and shopping highlights for Trend Wave.", <Users className="w-7 h-7" />, ["Brand updates", "Shopping event previews", "Customer support pointers"], { label: "Open Notifications", href: "/notifications" }),
  twitter: page("Twitter", "Social", "See quick Trend Wave updates for launches, deals and shopping alerts.", <Newspaper className="w-7 h-7" />, ["Fast deal updates", "Launch announcements", "Order and policy reminders"], { label: "See Alerts", href: "/notifications" }),
  youtube: page("YouTube", "Social", "Watch demo-style shopping videos, category edits and brand storytelling previews.", <Sparkles className="w-7 h-7" />, ["Lookbook videos", "Shopping guides", "Product story previews"], { label: "Shop Looks", href: "/products" }),
};

export function footerPageHref(label: string) {
  const slug = label.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const normalized = slug === "home-and-living" ? "home-living" : slug;
  return `/${normalized}`;
}

const SHOPPING_SLUGS = ["men", "women", "kids", "home-living", "beauty", "electronics", "sports"];
const SOCIAL_SLUGS = ["instagram", "facebook", "twitter", "youtube"];
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&q=80&auto=format&fit=crop";

const faqItems = [
  ["How do I track my order?", "Open Track Orders from the footer or checkout confirmation. The tracking page shows confirmed, packed, out for delivery and delivered states."],
  ["Can I use demo login?", "Yes. Use demo@trendwave.com and demo123 to try profile, wishlist, cart and checkout flows."],
  ["Where is my cart saved?", "Cart, wishlist and demo profile are stored locally in this browser so the frontend works without an API server."],
  ["How do returns work?", "Easy Returns page explains the demo return, exchange and support flow with a 30-day style preview."],
];

const policyCopy: Record<string, { heading: string; body: string }[]> = {
  "privacy-policy": [
    { heading: "Information We Store", body: "Trend Wave demo stores cart items, wishlist products and demo profile details in browser local storage for a smooth preview experience." },
    { heading: "Payments", body: "No real card, UPI or payment gateway processing happens in this project. Checkout is a frontend simulation." },
    { heading: "Control", body: "You can clear browser data to reset saved demo profile, wishlist and bag information." },
  ],
  "terms-of-use": [
    { heading: "Demo Experience", body: "Products, offers, orders, delivery estimates and support information are sample ecommerce data for UI testing." },
    { heading: "Shopping Flows", body: "Add to bag, wishlist, checkout and tracking are functional frontend flows built for this Trend Wave application." },
    { heading: "Content", body: "Images and product names are used to create a realistic shopping interface and may represent sample catalog items." },
  ],
  "cookie-policy": [
    { heading: "Local Storage", body: "The app uses browser storage for cart counts, wishlist state, demo login and checkout state." },
    { heading: "Session Experience", body: "Saved data keeps the app feeling continuous as you move between pages." },
    { heading: "Reset", body: "Clear browser site data if you want to reset the demo back to a fresh state." },
  ],
  "grievance-officer": [
    { heading: "Escalation Desk", body: "For policy, account or order-related concerns, use the contact flow and include your demo order ID." },
    { heading: "Response Window", body: "Demo responses are represented visually; in a production app this section would include SLA and official contact details." },
    { heading: "Order Issues", body: "Tracking, delivery and return issues can be reviewed from the order tracking and easy returns pages." },
  ],
};

function SupportContent({ slug }: { slug: string }) {
  if (slug === "contact-us") {
    return (
      <div className="grid lg:grid-cols-[1fr_420px] gap-5 md:gap-8">
        <section className="bg-white border rounded-sm p-5 md:p-7 shadow-sm">
          <h2 className="text-xl md:text-2xl font-black uppercase text-[#282C3F] mb-5">Contact <span className="text-[#FF3F6C]">Support</span></h2>
          <div className="grid md:grid-cols-3 gap-3 mb-6">
            {[
              { title: "Order Help", text: "Track, cancel, return and exchange support.", icon: <PackageCheck className="w-5 h-5" /> },
              { title: "Payment Help", text: "Card, UPI, COD and refund questions.", icon: <CreditCard className="w-5 h-5" /> },
              { title: "Chat Support", text: "Fast answers for shopping issues.", icon: <MessageCircle className="w-5 h-5" /> },
            ].map((item) => (
              <div key={item.title} className="bg-gradient-to-br from-white to-[#F5F5F6] border p-4 rounded-sm hover:border-[#FF3F6C]/35 hover:shadow-md transition-all">
                <div className="w-10 h-10 bg-[#FFF0F3] text-[#FF3F6C] rounded-sm flex items-center justify-center mb-3">{item.icon}</div>
                <h3 className="font-black text-[#282C3F] uppercase text-sm">{item.title}</h3>
                <p className="text-sm text-[#696B79] mt-1">{item.text}</p>
              </div>
            ))}
          </div>
          <form className="grid md:grid-cols-2 gap-3">
            {["Full name", "Email address", "Order ID", "Phone number"].map((field) => (
              <input key={field} placeholder={field} className="h-12 border bg-white px-4 text-sm outline-none focus:border-[#FF3F6C]" />
            ))}
            <textarea placeholder="Tell us what happened" className="md:col-span-2 min-h-32 border bg-white p-4 text-sm outline-none focus:border-[#FF3F6C]" />
            <button type="button" className="md:col-span-2 bg-[#080808] text-white py-3 text-xs font-extrabold uppercase rounded-sm hover:bg-[#FF3F6C] transition-colors">Submit Request</button>
          </form>
        </section>
        <aside className="relative overflow-hidden bg-[#080808] text-white rounded-sm p-5 md:p-6 h-fit">
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#FF3F6C]/25 blur-2xl" />
          <div className="relative">
          <h3 className="font-black uppercase text-xl">Support Hours</h3>
          <div className="mt-5 space-y-4 text-sm">
            <div className="flex gap-3"><Phone className="w-5 h-5 text-[#FF3F6C]" /><span>1800-TREND-WAVE</span></div>
            <div className="flex gap-3"><Headphones className="w-5 h-5 text-[#FF3F6C]" /><span>Chat support: 9 AM to 9 PM</span></div>
            <div className="flex gap-3"><PackageCheck className="w-5 h-5 text-[#FF3F6C]" /><span>Order help works best with tracking ID TW-2026-0701</span></div>
          </div>
          </div>
        </aside>
      </div>
    );
  }

  if (slug === "faq") {
    return (
      <section className="bg-white border rounded-sm p-5 md:p-7 shadow-sm">
        <h2 className="text-xl md:text-2xl font-black uppercase text-[#282C3F] mb-5">Frequently Asked <span className="text-[#FF3F6C]">Questions</span></h2>
        <div className="grid gap-3">
          {faqItems.map(([question, answer]) => (
            <div key={question} className="border bg-[#F5F5F6] p-4 md:p-5 rounded-sm hover:bg-white hover:border-[#FF3F6C]/30 transition-colors">
              <h3 className="font-black text-[#282C3F] flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-[#FF3F6C] text-white text-[10px] flex items-center justify-center shrink-0">Q</span>
                {question}
              </h3>
              <p className="text-sm text-[#696B79] mt-2 max-w-3xl">{answer}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (slug === "shipping-info" || slug === "easy-returns") {
    const steps = slug === "shipping-info"
      ? [["Order Placed", "Checkout confirms the order instantly."], ["Packed", "Warehouse scan starts the dispatch flow."], ["Delivered", "Estimated delivery in 2-4 business days."]]
      : [["Request", "Raise return request from support."], ["Pickup", "Package is picked up from saved address."], ["Refund", "Refund or exchange status appears in tracking."]];
    return (
      <section className="bg-white border rounded-sm p-5 md:p-7 shadow-sm">
        <h2 className="text-xl md:text-2xl font-black uppercase text-[#282C3F] mb-6">{slug === "shipping-info" ? "Shipping" : "Return"} <span className="text-[#FF3F6C]">Timeline</span></h2>
        <div className="grid md:grid-cols-3 gap-4">
          {steps.map(([title, body], index) => (
            <div key={title} className="relative bg-gradient-to-br from-[#F5F5F6] to-white border p-5 rounded-sm hover:border-[#FF3F6C]/30 transition-colors">
              <div className="text-4xl font-black text-[#FF3F6C]/20 mb-2">0{index + 1}</div>
              <h3 className="font-black uppercase text-[#282C3F]">{title}</h3>
              <p className="text-sm text-[#696B79] mt-2">{body}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return null;
}

function PolicyContent({ slug }: { slug: string }) {
  const sections = policyCopy[slug];
  if (!sections) return null;

  return (
    <section className="bg-white border rounded-sm p-5 md:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 border-b pb-5">
        <div className="flex items-center gap-3">
        <div className="w-11 h-11 bg-[#FFF0F3] text-[#FF3F6C] rounded-sm flex items-center justify-center">
          <FileText className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-black uppercase text-[#282C3F]">Policy <span className="text-[#FF3F6C]">Document</span></h2>
          <p className="text-xs text-[#696B79] font-bold">Last updated: July 1, 2026</p>
        </div>
        </div>
        <span className="w-fit bg-[#03A685]/10 text-[#03A685] px-3 py-2 rounded-full text-[10px] font-extrabold uppercase">Verified Demo Policy</span>
      </div>
      <div className="space-y-6">
        {sections.map((section, index) => (
          <article key={section.heading} className="grid md:grid-cols-[56px_1fr] gap-4">
            <div className="h-12 w-12 rounded-sm bg-[#080808] text-white flex items-center justify-center font-black">0{index + 1}</div>
            <div>
            <h3 className="font-black text-[#282C3F] uppercase">{section.heading}</h3>
            <p className="text-sm text-[#696B79] mt-2 leading-relaxed">{section.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PageMetrics() {
  return (
    <div className="grid grid-cols-3 gap-2 md:gap-3">
      {[
        ["24/7", "Help"],
        ["2-4D", "Delivery"],
        ["100%", "Secure"],
      ].map(([value, label]) => (
        <div key={label} className="bg-white/10 border border-white/10 px-3 py-3 rounded-sm">
          <div className="text-lg md:text-2xl font-black text-white">{value}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-white/45">{label}</div>
        </div>
      ))}
    </div>
  );
}

function EditorialContent({ slug }: { slug: string }) {
  if (slug === "blog" || slug === "press") {
    const cards = slug === "blog"
      ? ["Monsoon Wardrobe Refresh", "Sneaker Trends This Week", "Beauty Combos Under Rs. 999"]
      : ["Trend Wave launches premium shopping UI", "New demo order tracking experience", "Mobile-first customer account dashboard"];
    return (
      <section className="bg-white border rounded-sm p-5 md:p-7 shadow-sm">
        <h2 className="text-xl md:text-2xl font-black uppercase text-[#282C3F] mb-5">{slug === "blog" ? "Latest" : "Press"} <span className="text-[#FF3F6C]">Updates</span></h2>
        <div className="grid md:grid-cols-3 gap-4">
          {cards.map((card, index) => (
            <Link key={card} href="/products" className="group bg-[#F5F5F6] border rounded-sm overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all">
              <div className="aspect-video bg-[#080808] relative overflow-hidden">
                <img
                  src={`https://images.unsplash.com/${["photo-1483985988355-763728e1935b", "photo-1542291026-7eec264c27ff", "photo-1522335789203-aabd1fc54bc9"][index]}?w=700&q=80&auto=format&fit=crop`}
                  alt={card}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <div className="text-[10px] font-extrabold uppercase text-[#FF3F6C] mb-2">{slug === "blog" ? "Style Guide" : "Announcement"}</div>
                <h3 className="font-black text-[#282C3F] leading-tight">{card}</h3>
                <p className="text-sm text-[#696B79] mt-2">Read the full Trend Wave story and continue shopping related edits.</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    );
  }

  if (slug === "careers") {
    return (
      <section className="bg-white border rounded-sm p-5 md:p-7 shadow-sm">
        <h2 className="text-xl md:text-2xl font-black uppercase text-[#282C3F] mb-5">Open <span className="text-[#FF3F6C]">Roles</span></h2>
        {["Frontend Engineer", "Fashion Category Manager", "Customer Experience Lead", "Brand Partnerships Associate"].map((role) => (
          <div key={role} className="flex items-center justify-between gap-4 border-b last:border-b-0 py-4 hover:bg-[#FFF0F3] -mx-3 px-3 transition-colors">
            <div>
              <h3 className="font-black text-[#282C3F]">{role}</h3>
              <p className="text-sm text-[#696B79]">Mumbai / Remote · Full-time · Trend Wave team</p>
            </div>
            <button className="shrink-0 bg-[#282C3F] text-white px-4 py-2 rounded-sm text-xs font-extrabold uppercase">Apply</button>
          </div>
        ))}
      </section>
    );
  }

  if (slug === "site-map") {
    const links = ["Home", "Products", "Categories", "Wishlist", "Cart", "Checkout", "Profile", "Notifications", "Track Orders"];
    return (
      <section className="bg-white border rounded-sm p-5 md:p-7 shadow-sm">
        <h2 className="text-xl md:text-2xl font-black uppercase text-[#282C3F] mb-5">Site <span className="text-[#FF3F6C]">Map</span></h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
          {links.map((link) => {
            const href = link === "Home" ? "/" : link === "Track Orders" ? "/orders/track" : `/${link.toLowerCase()}`;
            return <Link key={link} href={href} className="border bg-[#F5F5F6] p-4 rounded-sm font-extrabold text-[#282C3F] hover:text-[#FF3F6C] hover:bg-white hover:shadow-md transition-all">{link}</Link>;
          })}
        </div>
      </section>
    );
  }

  return null;
}

function ShoppingContent({ slug }: { slug: string }) {
  if (!SHOPPING_SLUGS.includes(slug)) return null;
  const picks = ["Topwear", "Footwear", "Accessories", "New Arrivals"];
  const heroImage = slug === "beauty"
    ? "photo-1522335789203-aabd1fc54bc9"
    : slug === "electronics"
      ? "photo-1498049794561-7780e7231661"
      : slug === "home-living"
        ? "photo-1555041469-a586c61ea9bc"
        : "photo-1483985988355-763728e1935b";

  return (
    <section className="space-y-4">
      <div className="relative overflow-hidden bg-[#080808] border rounded-sm min-h-[300px] md:min-h-[380px]">
        <img
          src={`https://images.unsplash.com/${heroImage}?w=1400&q=84&auto=format&fit=crop`}
          alt=""
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="absolute inset-0 h-full w-full object-cover opacity-72"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/30 to-transparent" />
        <div className="relative z-10 p-5 md:p-8 h-full flex flex-col justify-end max-w-2xl">
          <div className="inline-flex w-fit items-center gap-2 bg-white/10 border border-white/15 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.24em] text-white/80 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#FF3F6C]" /> Curated Edit
          </div>
          <h2 className="text-3xl md:text-5xl font-black uppercase leading-none text-white">
            Shop <span className="text-[#FF3F6C]">Collections</span>
          </h2>
          <p className="text-white/70 mt-3 text-sm md:text-base">Premium category page with hero-led browsing, fast CTAs and product discovery blocks.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["New Season", "Top Rated", "Fast Delivery"].map((tag) => (
              <span key={tag} className="bg-white text-[#282C3F] px-3 py-2 text-[10px] font-extrabold uppercase rounded-sm">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {picks.map((pick, index) => (
          <Link key={pick} href="/products" className="relative overflow-hidden bg-[#080808] aspect-[4/5] rounded-sm group shadow-sm hover:shadow-xl transition-shadow">
            <img
              src={`https://images.unsplash.com/${heroImage}?w=600&q=80&auto=format&fit=crop&crop=${index % 2 === 0 ? "entropy" : "faces"}`}
              alt={pick}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="absolute inset-0 w-full h-full object-cover opacity-72 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <div className="absolute left-3 right-3 bottom-3 text-white">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF3F6C] mb-1">0{index + 1}</div>
              <div className="font-black uppercase text-sm md:text-base">{pick}</div>
              <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase text-white/75">Shop Now <ChevronRight className="w-3 h-3" /></div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function AppSocialContent({ slug }: { slug: string }) {
  if (![...SOCIAL_SLUGS, "app-store", "google-play", "corporate-info"].includes(slug)) return null;
  return (
    <section className="bg-white border rounded-sm p-5 md:p-7 shadow-sm">
      <div className="grid md:grid-cols-[320px_1fr] gap-6 items-center">
        <div className="relative overflow-hidden bg-[#080808] text-white rounded-sm p-6 min-h-[360px] flex flex-col justify-between">
          <div className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-[#FF3F6C]/25 blur-2xl" />
          <div className="absolute left-0 bottom-0 h-1 w-full bg-gradient-to-r from-[#FF3F6C] via-white/30 to-transparent" />
          <div>
            <div className="w-14 h-14 bg-[#FF3F6C] rounded-sm flex items-center justify-center mb-5">
              {slug.includes("play") || slug.includes("app") ? <Download className="w-7 h-7" /> : <Share2 className="w-7 h-7" />}
            </div>
            <h2 className="text-3xl font-black uppercase leading-none">Trend Wave</h2>
            <p className="text-white/60 text-sm mt-3">Premium shopping experience across mobile, social and web.</p>
          </div>
          <button className="mt-8 bg-white text-[#282C3F] py-3 rounded-sm text-xs font-extrabold uppercase flex items-center justify-center gap-2">
            {slug.includes("youtube") ? <PlayCircle className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />} Open Preview
          </button>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          {["Daily drops", "Price alerts", "Order updates"].map((item) => (
            <div key={item} className="bg-gradient-to-br from-white to-[#F5F5F6] border rounded-sm p-4 hover:border-[#FF3F6C]/30 hover:shadow-md transition-all">
              <CalendarDays className="w-5 h-5 text-[#FF3F6C] mb-3" />
              <h3 className="font-black uppercase text-[#282C3F] text-sm">{item}</h3>
              <p className="text-sm text-[#696B79] mt-2">A polished preview area for real brand destinations.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RichContent({ slug, data }: { slug: string; data: FooterPageData }) {
  const shopping = ShoppingContent({ slug });
  const support = SupportContent({ slug });
  const policy = PolicyContent({ slug });
  const editorial = EditorialContent({ slug });
  const appSocial = AppSocialContent({ slug });
  const hasCustom = Boolean(shopping || support || policy || editorial || appSocial);

  return (
    <>
      {shopping}
      {support}
      {policy}
      {editorial}
      {appSocial}
      {!hasCustom && (
        <section className="bg-white border rounded-sm p-5 md:p-7 shadow-sm">
          <h2 className="text-xl md:text-2xl font-black uppercase text-[#282C3F] mb-5">
            Trend Wave <span className="text-[#FF3F6C]">Details</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-3">
            {data.points.map((point) => (
              <div key={point} className="bg-[#F5F5F6] border p-4 rounded-sm">
                <div className="w-8 h-8 rounded-full bg-[#FFF0F3] text-[#FF3F6C] flex items-center justify-center mb-3">
                  <ChevronRight className="w-4 h-4" />
                </div>
                <p className="text-sm font-bold text-[#282C3F] leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default function FooterPage({ slug }: { slug: string }) {
  const data = FOOTER_PAGES[slug];

  if (!data) {
    return (
      <div className="min-h-[70vh] bg-[#F5F5F6] flex items-center justify-center px-4">
        <div className="bg-white border rounded-sm p-8 text-center max-w-md">
          <h1 className="text-2xl font-black uppercase text-[#282C3F]">Page not found</h1>
          <p className="text-sm text-[#696B79] mt-2">This footer page is not available yet.</p>
          <Link href="/" className="mt-5 inline-flex bg-[#FF3F6C] text-white px-5 py-3 rounded-sm text-xs font-extrabold uppercase">Go Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#F5F5F6]">
      <div className="relative overflow-hidden bg-[#080808] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_15%,rgba(255,63,108,0.32),transparent_32%),radial-gradient(circle_at_82%_0%,rgba(255,255,255,0.10),transparent_24%)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF3F6C] to-transparent" />
        <div className="relative max-w-screen-2xl mx-auto px-4 md:px-10 py-8 md:py-12">
          <div className="grid lg:grid-cols-[1fr_360px] gap-6 lg:items-end">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-white/8 border border-white/10 px-3 py-2 rounded-full text-[10px] font-extrabold uppercase tracking-[0.28em] text-white/70 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#FF3F6C]" />
                {data.eyebrow}
              </div>
              <h1
                className="font-black uppercase leading-none text-white"
                style={{
                  fontSize: "clamp(2.4rem, 5.6vw, 5.4rem)",
                  lineHeight: 1.02,
                  letterSpacing: 0,
                  WebkitTextStroke: "1px #FF3F6C",
                  textShadow: "0 0 34px rgba(255,63,108,0.35)",
                }}
              >
                {data.title}
              </h1>
              <div className="mt-3 h-1 w-24 bg-gradient-to-r from-[#FF3F6C] via-white/60 to-transparent" />
              <p className="text-white/68 mt-4 max-w-2xl text-sm md:text-base leading-relaxed">{data.description}</p>
              <div className="mt-6 max-w-lg">
                <PageMetrics />
              </div>
            </div>

            <div className="bg-white/8 border border-white/10 rounded-sm p-5 backdrop-blur">
              <div className="h-16 w-16 rounded-sm bg-[#FF3F6C] flex items-center justify-center shadow-[0_0_30px_rgba(255,63,108,0.35)] mb-5">
                {data.icon}
              </div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-white/45">Page Status</div>
              <div className="mt-2 text-2xl font-black uppercase">Live & Linked</div>
              <p className="text-sm text-white/55 mt-2">Footer se connected original-style page, responsive layout ke saath.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-10 py-6 md:py-10">
        <div className="grid xl:grid-cols-[1fr_340px] gap-5 md:gap-8">
          <div className="min-w-0">
            <RichContent slug={slug} data={data} />
          </div>

          <aside className="space-y-4">
            <div className="bg-white border rounded-sm p-5 h-fit shadow-sm">
              <h3 className="font-black uppercase text-[#282C3F]">Quick Action</h3>
              <p className="text-sm text-[#696B79] mt-2 mb-5">Continue from this page into a working Trend Wave flow.</p>
              {data.cta && (
                <Link href={data.cta.href} className="flex items-center justify-center gap-2 bg-[#FF3F6C] text-white py-3 rounded-sm text-xs font-extrabold uppercase hover:bg-[#080808] transition-colors">
                  {data.cta.label} <ChevronRight className="w-4 h-4" />
                </Link>
              )}
            </div>
            <div className="relative overflow-hidden bg-[#080808] text-white rounded-sm p-5">
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#FF3F6C]/25 blur-2xl" />
              <div className="relative">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#FF3F6C] mb-2">Trend Wave Help</div>
              <h3 className="font-black uppercase text-xl">Need more?</h3>
              <div className="mt-4 grid gap-2">
                <Link href="/contact-us" className="bg-white/10 border border-white/10 px-4 py-3 rounded-sm text-xs font-extrabold uppercase hover:bg-white hover:text-[#282C3F] transition-colors">Contact Support</Link>
                <Link href="/faq" className="bg-white/10 border border-white/10 px-4 py-3 rounded-sm text-xs font-extrabold uppercase hover:bg-white hover:text-[#282C3F] transition-colors">Read FAQ</Link>
                <Link href="/orders/track" className="bg-white/10 border border-white/10 px-4 py-3 rounded-sm text-xs font-extrabold uppercase hover:bg-white hover:text-[#282C3F] transition-colors">Track Order</Link>
              </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
