"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ShoppingCart, Heart, Star, Shield, Truck, ChevronRight, Minus, Plus, Check } from 'lucide-react';
import { products } from "@/lib/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/ProductCard";
import { use } from "react";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const { addItem } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="bg-[#0d0d0d] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-[#111] border-b border-[#222] py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-[#666]">
            <Link href="/" className="hover:text-[#c0a060] transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/shop" className="hover:text-[#c0a060] transition-colors">Shop</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href={"/shop?category=" + product.category} className="hover:text-[#c0a060] transition-colors capitalize">
              {product.category}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#aaa] truncate max-w-[200px]">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="relative bg-[#1a1a1a] rounded-lg overflow-hidden aspect-square mb-3 border border-[#222]">
              <img
                src={product.images[selectedImage] || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {discount && (
                <div className="absolute top-4 left-4 bg-[#b22222] text-white text-sm font-black px-3 py-1 rounded">
                  -{discount}% OFF
                </div>
              )}
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="text-white font-black text-xl uppercase tracking-wider">Out of Stock</span>
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={"w-20 h-20 rounded border-2 overflow-hidden transition-all " + (selectedImage === i ? "border-[#b22222]" : "border-[#333] hover:border-[#555]")}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="text-[#888] text-xs uppercase tracking-widest mb-2">{product.brand} · {product.subcategory}</div>
            <h1 className="text-white font-black text-3xl sm:text-4xl leading-tight mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={"w-4 h-4 " + (star <= Math.round(product.rating) ? "fill-[#c0a060] text-[#c0a060]" : "text-[#444]")}
                  />
                ))}
              </div>
              <span className="text-[#c0a060] font-bold text-sm">{product.rating}</span>
              <span className="text-[#555] text-sm">({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[#c0a060] font-black text-4xl">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-[#555] text-xl line-through">${product.originalPrice.toFixed(2)}</span>
              )}
              {discount && (
                <span className="bg-[#b22222]/20 text-[#b22222] text-sm font-bold px-2 py-0.5 rounded">
                  Save {discount}%
                </span>
              )}
            </div>

            <p className="text-[#aaa] text-sm leading-relaxed mb-6">{product.description}</p>

            {/* Stock status */}
            <div className="flex items-center gap-2 mb-6">
              <div className={"w-2 h-2 rounded-full " + (product.inStock ? "bg-green-500" : "bg-[#555]")} />
              <span className={"text-sm font-semibold " + (product.inStock ? "text-green-400" : "text-[#555]")}>\n                {product.inStock ? "In Stock — Ships within 24 hours" : "Out of Stock"}
              </span>
            </div>

            {/* Quantity */}
            {product.inStock && (
              <div className="flex items-center gap-4 mb-5">
                <span className="text-[#888] text-sm uppercase tracking-wider">Qty:</span>
                <div className="flex items-center border border-[#333] rounded overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center text-[#aaa] hover:bg-[#222] hover:text-white transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-white font-bold text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center text-[#aaa] hover:bg-[#222] hover:text-white transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={"flex-1 flex items-center justify-center gap-2 py-4 rounded font-bold uppercase tracking-wider text-sm transition-all " + (product.inStock ? "bg-[#b22222] hover:bg-[#9a1c1c] text-white" : "bg-[#222] text-[#555] cursor-not-allowed")}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    {product.inStock ? "Add to Cart" : "Out of Stock"}
                  </>
                )}
              </button>
              <button
                onClick={() => toggleItem(product)}
                className={"w-14 flex items-center justify-center rounded border transition-colors " + (wishlisted ? "border-[#b22222] bg-[#b22222]/10 text-[#b22222]" : "border-[#333] text-[#aaa] hover:border-[#b22222] hover:text-[#b22222]")}
                aria-label="Toggle wishlist"
              >
                <Heart className={"w-5 h-5 " + (wishlisted ? "fill-[#b22222]" : "")} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { icon: Shield, text: "Secure Checkout" },
                { icon: Truck, text: "Free Shipping $150+" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 bg-[#111] border border-[#222] rounded p-3">
                  <Icon className="w-4 h-4 text-[#c0a060]" />
                  <span className="text-[#888] text-xs">{text}</span>
                </div>
              ))}
            </div>

            {/* Legal notice */}
            <div className="bg-[#1a1a1a] border border-[#333] rounded p-3 text-xs text-[#666] leading-relaxed">
              ⚠️ <strong className="text-[#888]">Legal Notice:</strong> Firearm purchases require a valid FFL transfer. You must be 18+ (21+ for handguns). All sales subject to federal, state, and local laws.
            </div>
          </div>
        </div>

        {/* Specs */}
        <div className="mt-14">
          <h2 className="text-white font-black text-2xl uppercase mb-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#222]" />
            <span>Specifications</span>
            <div className="h-px flex-1 bg-[#222]" />
          </h2>
          <div className="bg-[#111] border border-[#222] rounded-lg overflow-hidden">
            {Object.entries(product.specs).map(([key, value], i) => (
              <div
                key={key}
                className={"flex items-center py-3 px-5 " + (i % 2 === 0 ? "bg-[#111]" : "bg-[#0d0d0d]")}
              >
                <span className="text-[#888] text-sm w-1/3 font-semibold">{key}</span>
                <span className="text-white text-sm">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="text-white font-black text-2xl uppercase mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
