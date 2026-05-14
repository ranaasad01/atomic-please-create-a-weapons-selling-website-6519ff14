export const dynamic = "force-dynamic";
import Link from "next/link";
import { ArrowRight, Shield, Truck, Star, Award, ChevronRight } from 'lucide-react';
import { products, categories } from "@/lib/data/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.featured);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <div className="bg-[#0d0d0d]">
      {/* ── HERO ── */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://cdn-fastly.thefirearmblog.com/media/2024/05/19/14560414/the-retro-ar-collection-of-enhanced-tactical-arms.jpg?size=720x845&nocrop=1"
            alt="Tactical Arms"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-[#b22222]" />
              <span className="text-[#b22222] text-xs font-bold uppercase tracking-[0.3em]">
                FFL Licensed Dealer
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase leading-none mb-6">
              <span className="text-white">FORGED</span>
              <br />
              <span className="text-[#b22222]">FOR</span>
              <br />
              <span className="text-[#c0a060]">BATTLE</span>
            </h1>
            <p className="text-[#aaa] text-lg leading-relaxed mb-8 max-w-lg">
              America&apos;s premier tactical arms dealer. Premium firearms, blades, ammunition, and gear trusted by law enforcement, military veterans, and responsible civilians.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="flex items-center gap-2 bg-[#b22222] hover:bg-[#9a1c1c] text-white font-bold px-8 py-4 rounded uppercase tracking-wider text-sm transition-all hover:gap-3"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shop?category=firearms"
                className="flex items-center gap-2 border border-[#c0a060] text-[#c0a060] hover:bg-[#c0a060] hover:text-[#1a1a1a] font-bold px-8 py-4 rounded uppercase tracking-wider text-sm transition-all"
              >
                View Firearms
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 mt-10">
              {[
                { icon: Shield, text: "FFL Licensed" },
                { icon: Truck, text: "Free Shipping $150+" },
                { icon: Award, text: "Veteran Owned" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-[#888] text-sm">
                  <Icon className="w-4 h-4 text-[#c0a060]" />
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#555] text-xs uppercase tracking-widest">
          <span>Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#555] to-transparent" />
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-[#111] border-y border-[#222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "15,000+", label: "Products In Stock" },
              { value: "50,000+", label: "Happy Customers" },
              { value: "16 Years", label: "In Business" },
              { value: "4.9★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-[#c0a060] font-black text-2xl sm:text-3xl">{stat.value}</div>
                <div className="text-[#666] text-xs uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-px w-6 bg-[#b22222]" />
              <span className="text-[#b22222] text-xs font-bold uppercase tracking-[0.3em]">Browse By</span>
            </div>
            <h2 className="text-white font-black text-3xl uppercase">Categories</h2>
          </div>
          <Link href="/shop" className="text-[#c0a060] hover:text-white text-sm font-semibold flex items-center gap-1 transition-colors">
            All Products <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={"/shop?category=" + cat.id}
              className="group relative overflow-hidden rounded-lg aspect-[4/3] bg-[#1a1a1a] border border-[#222] hover:border-[#b22222] transition-all"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-black text-lg uppercase">{cat.name}</h3>
                <p className="text-[#aaa] text-xs">{cat.description}</p>
                <div className="text-[#c0a060] text-xs font-semibold mt-1">{cat.count} products</div>
              </div>
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-[#c0a060]" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="bg-[#0a0a0a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="h-px w-6 bg-[#b22222]" />
                <span className="text-[#b22222] text-xs font-bold uppercase tracking-[0.3em]">Hand Picked</span>
              </div>
              <h2 className="text-white font-black text-3xl uppercase">Featured Products</h2>
            </div>
            <Link href="/shop" className="text-[#c0a060] hover:text-white text-sm font-semibold flex items-center gap-1 transition-colors">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <section className="relative overflow-hidden bg-[#b22222] py-12">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-white font-black text-3xl sm:text-4xl uppercase mb-3">
            Free Shipping on Orders Over $150
          </h2>
          <p className="text-red-200 mb-6 text-lg">
            Plus free FFL transfer coordination on all firearm purchases
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-white text-[#b22222] font-black px-8 py-3 rounded uppercase tracking-wider hover:bg-[#f5f5f5] transition-colors"
          >
            Shop Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── BEST SELLERS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-px w-6 bg-[#b22222]" />
              <span className="text-[#b22222] text-xs font-bold uppercase tracking-[0.3em]">Top Rated</span>
            </div>
            <h2 className="text-white font-black text-3xl uppercase">Best Sellers</h2>
          </div>
          <Link href="/shop" className="text-[#c0a060] hover:text-white text-sm font-semibold flex items-center gap-1 transition-colors">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="bg-[#111] border-y border-[#222] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="h-px w-6 bg-[#b22222]" />
              <span className="text-[#b22222] text-xs font-bold uppercase tracking-[0.3em]">Why IronForge</span>
              <div className="h-px w-6 bg-[#b22222]" />
            </div>
            <h2 className="text-white font-black text-3xl uppercase">The Tactical Advantage</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "FFL Licensed",
                desc: "Fully licensed federal firearms dealer. All transfers handled legally and professionally.",
              },
              {
                icon: Award,
                title: "Veteran Owned",
                desc: "Founded by US Army veterans. We understand what quality tactical gear means in the field.",
              },
              {
                icon: Star,
                title: "Expert Staff",
                desc: "Our team includes former law enforcement and military personnel with real-world experience.",
              },
              {
                icon: Truck,
                title: "Fast Shipping",
                desc: "Orders ship within 24 hours. Free shipping on orders over $150. Discreet packaging.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-6 bg-[#1a1a1a] rounded-lg border border-[#222]">
                <div className="w-12 h-12 bg-[#b22222]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-[#b22222]" />
                </div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-2">{title}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-px w-6 bg-[#b22222]" />
            <span className="text-[#b22222] text-xs font-bold uppercase tracking-[0.3em]">Customer Reviews</span>
            <div className="h-px w-6 bg-[#b22222]" />
          </div>
          <h2 className="text-white font-black text-3xl uppercase">What Our Customers Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Sgt. Marcus T.",
              role: "US Army Veteran",
              text: "IronForge has the best selection of tactical gear I've found online. The Glock 17 I ordered arrived perfectly packaged and the FFL transfer was seamless. Will be back.",
              rating: 5,
            },
            {
              name: "Officer R. Chen",
              role: "Law Enforcement",
              text: "As a police officer, I need gear I can trust. IronForge consistently delivers quality products at competitive prices. The Streamlight TLR-1 is a game changer.",
              rating: 5,
            },
            {
              name: "James W.",
              role: "Competitive Shooter",
              text: "Ordered the Benchmade 940 and it arrived in 2 days. Packaging was discreet and professional. Customer service answered all my questions about the blade specs.",
              rating: 5,
            },
          ].map((review) => (
            <div key={review.name} className="bg-[#111] border border-[#222] rounded-lg p-6">
              <div className="flex mb-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-[#c0a060] text-[#c0a060]" />
                ))}
              </div>
              <p className="text-[#aaa] text-sm leading-relaxed mb-4 italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <div>
                <div className="text-white font-bold text-sm">{review.name}</div>
                <div className="text-[#666] text-xs">{review.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="bg-[#0a0a0a] border-t border-[#222] py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-white font-black text-4xl uppercase mb-4">
            Ready to Gear Up?
          </h2>
          <p className="text-[#888] text-lg mb-8">
            Browse our full catalog of premium tactical arms and accessories. All purchases are legal, secure, and shipped with care.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/shop"
              className="flex items-center gap-2 bg-[#b22222] hover:bg-[#9a1c1c] text-white font-bold px-10 py-4 rounded uppercase tracking-wider transition-colors"
            >
              Browse All Products <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/register"
              className="flex items-center gap-2 border border-[#444] text-[#aaa] hover:border-[#c0a060] hover:text-[#c0a060] font-bold px-10 py-4 rounded uppercase tracking-wider transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
