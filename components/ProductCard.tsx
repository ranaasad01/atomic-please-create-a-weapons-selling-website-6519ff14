"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface Props {
  product: Product;
  className?: string;
}

const badgeConfig: Record<string, { label: string; className: string }> = {
  new: { label: "NEW", className: "bg-[#c0a060] text-[#1a1a1a]" },
  sale: { label: "SALE", className: "bg-[#b22222] text-white" },
  "out-of-stock": { label: "OUT OF STOCK", className: "bg-[#444] text-[#aaa]" },
  "best-seller": { label: "BEST SELLER", className: "bg-[#1a5c1a] text-white" },
};

export default function ProductCard({ product, className = "" }: Props) {
  const { addItem } = useCart();
  const { isWishlisted, toggleItem } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const btnClass = product.inStock
    ? "bg-[#b22222] hover:bg-[#9a1c1c] text-white"
    : "bg-[#222] text-[#555] cursor-not-allowed";

  return (
    <div className={"group bg-[#111] border border-[#222] rounded-lg overflow-hidden hover:border-[#444] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 " + className}>
      {/* Image */}
      <div className="relative overflow-hidden bg-[#1a1a1a] aspect-square">
        <Link href={"/shop/" + product.slug}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Badge */}
        {product.badge && badgeConfig[product.badge] && (
          <div className={"absolute top-2 left-2 text-xs font-black px-2 py-1 rounded tracking-wider " + badgeConfig[product.badge].className}>
            {badgeConfig[product.badge].label}
          </div>
        )}

        {/* Discount */}
        {discount && (
          <div className="absolute top-2 right-2 bg-[#b22222] text-white text-xs font-black px-2 py-1 rounded">
            -{discount}%
          </div>
        )}

        {/* Wishlist */}
        <button
          onClick={() => toggleItem(product)}
          className="absolute bottom-2 right-2 w-8 h-8 bg-[#1a1a1a]/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-[#b22222]"
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={"w-4 h-4 " + (wishlisted ? "fill-[#b22222] text-[#b22222]" : "text-white")} />
        </button>

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-[#aaa] font-bold uppercase tracking-wider text-sm">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="text-[#888] text-xs uppercase tracking-wider mb-1">
          {product.brand}
        </div>
        <Link href={"/shop/" + product.slug}>
          <h3 className="text-white font-bold text-sm leading-tight mb-2 hover:text-[#c0a060] transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={"w-3 h-3 " + (star <= Math.round(product.rating) ? "fill-[#c0a060] text-[#c0a060]" : "text-[#444]")}
              />
            ))}
          </div>
          <span className="text-[#666] text-xs">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[#c0a060] font-black text-lg">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-[#555] text-sm line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          onClick={() => { if (product.inStock) addItem(product); }}
          disabled={!product.inStock}
          className={"w-full flex items-center justify-center gap-2 py-2.5 rounded text-sm font-bold uppercase tracking-wider transition-colors " + btnClass}
        >
          <ShoppingCart className="w-4 h-4" />
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}
