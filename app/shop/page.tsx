"use client";

import { useState, useMemo, Suspense } from "react";
import { Search, SlidersHorizontal, X, ChevronDown, Star, ShoppingCart, Heart } from 'lucide-react';
import Link from "next/link";
import { products, brands } from "@/lib/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Product } from "@/lib/types";

const CATEGORIES = [
  { id: "firearms", label: "Firearms" },
  { id: "knives", label: "Knives" },
  { id: "ammunition", label: "Ammunition" },
  { id: "accessories", label: "Accessories" },
];

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest" },
];

const badgeConfig: Record<string, { label: string; cls: string }> = {
  new: { label: "NEW", cls: "bg-[#c0a060] text-[#1a1a1a]" },
  sale: { label: "SALE", cls: "bg-[#b22222] text-white" },
  "out-of-stock": { label: "OUT OF STOCK", cls: "bg-[#444] text-[#aaa]" },
  "best-seller": { label: "BEST SELLER", cls: "bg-[#1a5c1a] text-white" },
};

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="group bg-[#111] border border-[#222] rounded-lg overflow-hidden hover:border-[#444] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50">
      <div className="relative overflow-hidden bg-[#1a1a1a] aspect-square">
        <Link href={"/shop/" + product.slug}>
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </Link>
        {product.badge && badgeConfig[product.badge] && (
          <div className={"absolute top-2 left-2 text-xs font-black px-2 py-1 rounded tracking-wider " + badgeConfig[product.badge].cls}>
            {badgeConfig[product.badge].label}
          </div>
        )}
        {discount && (
          <div className="absolute top-2 right-2 bg-[#b22222] text-white text-xs font-black px-2 py-1 rounded">
            -{discount}%
          </div>
        )}
        <button
          onClick={() => toggleItem(product)}
          className="absolute bottom-2 right-2 w-8 h-8 bg-[#1a1a1a]/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-[#b22222]"
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={"w-4 h-4 " + (wishlisted ? "fill-[#b22222] text-[#b22222]" : "text-white")} />
        </button>
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-[#aaa] font-bold uppercase tracking-wider text-sm">Out of Stock</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="text-[#888] text-xs uppercase tracking-wider mb-1">{product.brand}</div>
        <Link href={"/shop/" + product.slug}>
          <h3 className="text-white font-bold text-sm leading-tight mb-2 hover:text-[#c0a060] transition-colors line-clamp-2">{product.name}</h3>
        </Link>
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className={"w-3 h-3 " + (s <= Math.round(product.rating) ? "fill-[#c0a060] text-[#c0a060]" : "text-[#444]")} />
            ))}
          </div>
          <span className="text-[#666] text-xs">({product.reviewCount})</span>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[#c0a060] font-black text-lg">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-[#555] text-sm line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        <button
          onClick={() => { if (product.inStock) addItem(product); }}
          disabled={!product.inStock}
          className={"w-full flex items-center justify-center gap-2 py-2.5 rounded text-sm font-bold uppercase tracking-wider transition-colors " + (product.inStock ? "bg-[#b22222] hover:bg-[#9a1c1c] text-white" : "bg-[#222] text-[#555] cursor-not-allowed")}
        >
          <ShoppingCart className="w-4 h-4" />
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}

function FilterPanel({
  selectedCategories, toggleCategory,
  selectedBrands, toggleBrand,
  priceMin, setPriceMin,
  priceMax, setPriceMax,
  inStockOnly, setInStockOnly,
  hasFilters, clearFilters,
}: {
  selectedCategories: string[]; toggleCategory: (c: string) => void;
  selectedBrands: string[]; toggleBrand: (b: string) => void;
  priceMin: number; setPriceMin: (n: number) => void;
  priceMax: number; setPriceMax: (n: number) => void;
  inStockOnly: boolean; setInStockOnly: (b: boolean) => void;
  hasFilters: boolean; clearFilters: () => void;
}) {
  return (
    <div className="space-y-6">
      {hasFilters && (
        <button onClick={clearFilters} className="flex items-center gap-1.5 text-[#b22222] text-sm font-semibold hover:text-red-400 transition-colors">
          <X className="w-4 h-4" /> Clear All Filters
        </button>
      )}
      <div>
        <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-3">Category</h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="checkbox" checked={selectedCategories.includes(cat.id)} onChange={() => toggleCategory(cat.id)} className="w-4 h-4 accent-[#b22222] rounded" />
              <span className="text-[#aaa] group-hover:text-white text-sm transition-colors">{cat.label}</span>
              <span className="ml-auto text-[#555] text-xs">{products.filter((p) => p.category === cat.id).length}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-3">Price Range</h3>
        <div className="flex items-center gap-2 mb-2">
          <input type="number" value={priceMin} onChange={(e) => setPriceMin(Number(e.target.value))} className="w-full bg-[#1a1a1a] border border-[#333] text-white text-sm px-2 py-1.5 rounded focus:outline-none focus:border-[#b22222]" placeholder="Min" />
          <span className="text-[#555]">—</span>
          <input type="number" value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full bg-[#1a1a1a] border border-[#333] text-white text-sm px-2 py-1.5 rounded focus:outline-none focus:border-[#b22222]" placeholder="Max" />
        </div>
        <div className="text-[#666] text-xs">${priceMin} — ${priceMax}</div>
      </div>
      <div>
        <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-3">Brand</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => toggleBrand(brand)} className="w-4 h-4 accent-[#b22222] rounded" />
              <span className="text-[#aaa] group-hover:text-white text-sm transition-colors">{brand}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className="flex items-center gap-2.5 cursor-pointer group">
          <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="w-4 h-4 accent-[#b22222] rounded" />
          <span className="text-[#aaa] group-hover:text-white text-sm transition-colors font-semibold">In Stock Only</span>
        </label>
      </div>
    </div>
  );
}

function ShopContent() {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(2000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleCategory = (cat: string) =>
    setSelectedCategories((prev) => prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]);
  const toggleBrand = (brand: string) =>
    setSelectedBrands((prev) => prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (selectedCategories.length > 0) result = result.filter((p) => selectedCategories.includes(p.category));
    if (selectedBrands.length > 0) result = result.filter((p) => selectedBrands.includes(p.brand));
    result = result.filter((p) => p.price >= priceMin && p.price <= priceMax);
    if (inStockOnly) result = result.filter((p) => p.inStock);
    switch (sort) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "rating": result.sort((a, b) => b.rating - a.rating); break;
      case "newest": result.sort((a, b) => (a.badge === "new" ? -1 : b.badge === "new" ? 1 : 0)); break;
    }
    return result;
  }, [search, selectedCategories, selectedBrands, priceMin, priceMax, inStockOnly, sort]);

  const hasFilters = selectedCategories.length > 0 || selectedBrands.length > 0 || priceMin > 0 || priceMax < 2000 || inStockOnly || !!search;
  const clearFilters = () => { setSelectedCategories([]); setSelectedBrands([]); setPriceMin(0); setPriceMax(2000); setInStockOnly(false); setSearch(""); };

  const filterProps = { selectedCategories, toggleCategory, selectedBrands, toggleBrand, priceMin, setPriceMin, priceMax, setPriceMax, inStockOnly, setInStockOnly, hasFilters, clearFilters };

  return (
    <div className="bg-[#0d0d0d] min-h-screen">
      {/* ── PAGE HEADER ── */}
      <div className="bg-[#111] border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-px w-6 bg-[#b22222]" />
            <span className="text-[#b22222] text-xs font-bold uppercase tracking-[0.3em]">IronForge Tactical</span>
          </div>
          <h1 className="text-white font-black text-4xl sm:text-5xl uppercase mb-2">The Armory</h1>
          <p className="text-[#666] text-sm max-w-xl">
            Browse our full catalog of premium firearms, tactical knives, ammunition, and accessories. All products are FFL-compliant and ship within 24 hours.
          </p>
        </div>
      </div>

      {/* ── CATEGORY QUICK FILTERS ── */}
      <div className="bg-[#0d0d0d] border-b border-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedCategories([])}
              className={"flex-shrink-0 px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors " + (selectedCategories.length === 0 ? "bg-[#b22222] text-white" : "bg-[#1a1a1a] border border-[#333] text-[#aaa] hover:border-[#555]")}
            >
              All ({products.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategories([cat.id])}
                className={"flex-shrink-0 px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors " + (selectedCategories.includes(cat.id) && selectedCategories.length === 1 ? "bg-[#b22222] text-white" : "bg-[#1a1a1a] border border-[#333] text-[#aaa] hover:border-[#555]")}
              >
                {cat.label} ({products.filter((p) => p.category === cat.id).length})
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ── SEARCH + SORT BAR ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search firearms, knives, ammo, accessories..."
              className="w-full bg-[#111] border border-[#333] text-white pl-10 pr-4 py-2.5 rounded text-sm focus:outline-none focus:border-[#b22222] transition-colors placeholder-[#555]"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none bg-[#111] border border-[#333] text-[#aaa] px-4 py-2.5 pr-8 rounded text-sm focus:outline-none focus:border-[#b22222] transition-colors cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555] pointer-events-none" />
          </div>
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 bg-[#111] border border-[#333] text-[#aaa] hover:text-white px-4 py-2.5 rounded text-sm transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
            {hasFilters && <span className="bg-[#b22222] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">!</span>}
          </button>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-[#666] text-sm">
            Showing <span className="text-white font-semibold">{filtered.length}</span> of <span className="text-white font-semibold">{products.length}</span> products
          </p>
          {hasFilters && (
            <button onClick={clearFilters} className="text-[#b22222] hover:text-red-400 text-xs font-semibold flex items-center gap-1 transition-colors">
              <X className="w-3 h-3" /> Clear filters
            </button>
          )}
        </div>

        <div className="flex gap-8">
          {/* ── DESKTOP SIDEBAR ── */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="bg-[#111] border border-[#222] rounded-lg p-5 sticky top-24">
              <h2 className="text-white font-black uppercase tracking-wider text-sm mb-5 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#b22222]" /> Filters
              </h2>
              <FilterPanel {...filterProps} />
            </div>
          </aside>

          {/* ── MOBILE FILTER DRAWER ── */}
          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/70" onClick={() => setMobileFiltersOpen(false)} />
              <div className="absolute right-0 top-0 bottom-0 w-72 bg-[#111] border-l border-[#222] p-5 overflow-y-auto">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-white font-black uppercase tracking-wider text-sm">Filters</h2>
                  <button onClick={() => setMobileFiltersOpen(false)} className="text-[#aaa] hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <FilterPanel {...filterProps} />
                <button onClick={() => setMobileFiltersOpen(false)} className="mt-6 w-full bg-[#b22222] text-white font-bold py-3 rounded uppercase tracking-wider text-sm">
                  Apply Filters
                </button>
              </div>
            </div>
          )}

          {/* ── PRODUCT GRID ── */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-[#333] text-7xl mb-4">🎯</div>
                <h3 className="text-white font-bold text-xl mb-2">No products found</h3>
                <p className="text-[#666] mb-6 text-sm">Try adjusting your filters or search terms to find what you&apos;re looking for.</p>
                <button onClick={clearFilters} className="bg-[#b22222] hover:bg-[#9a1c1c] text-white font-bold px-6 py-3 rounded uppercase tracking-wider text-sm transition-colors">
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* ── BOTTOM INFO STRIP ── */}
            {filtered.length > 0 && (
              <div className="mt-12 bg-[#111] border border-[#222] rounded-lg p-6">
                <h3 className="text-white font-black uppercase text-sm mb-3">Shopping at IronForge Tactical</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#666]">
                  <div>
                    <div className="text-[#c0a060] font-bold mb-1">🔒 Secure & Legal</div>
                    All firearm purchases require a valid FFL transfer to your local licensed dealer. We handle all the paperwork.
                  </div>
                  <div>
                    <div className="text-[#c0a060] font-bold mb-1">🚚 Fast Shipping</div>
                    Orders placed before 2 PM EST ship same day. Free shipping on all orders over $150. Discreet packaging guaranteed.
                  </div>
                  <div>
                    <div className="text-[#c0a060] font-bold mb-1">✅ Age Verified</div>
                    Must be 18+ for long guns and 21+ for handguns. All purchases subject to federal, state, and local laws.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-[#b22222] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#666] text-sm uppercase tracking-wider">Loading Armory...</p>
        </div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
