"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, User, Heart, Search, Menu, X, ChevronDown, Target } from 'lucide-react';
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

const navLinks = [
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "All Products", href: "/shop" },
      { label: "Firearms", href: "/shop?category=firearms" },
      { label: "Knives", href: "/shop?category=knives" },
      { label: "Ammunition", href: "/shop?category=ammunition" },
      { label: "Accessories", href: "/shop?category=accessories" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const { totalItems } = useCart();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-[#0d0d0d] border-b border-[#2a2a2a]">
      {/* Top bar */}
      <div className="bg-[#b22222] text-white text-xs text-center py-1.5 px-4">
        🔒 All purchases require valid ID verification. Must be 18+ to purchase. Free shipping on orders over $150.
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-[#b22222] rounded flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-white font-black text-xl tracking-wider uppercase">
                IRON<span className="text-[#c0a060]">FORGE</span>
              </span>
              <div className="text-[#888] text-[9px] tracking-[0.2em] uppercase -mt-1">
                Tactical Arms
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative group"
                  onMouseEnter={() => setShopOpen(true)}
                  onMouseLeave={() => setShopOpen(false)}
                >
                  <button className="flex items-center gap-1 text-[#ccc] hover:text-[#c0a060] text-sm font-semibold uppercase tracking-wider transition-colors">
                    {link.label}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  {shopOpen && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-[#1a1a1a] border border-[#333] rounded shadow-2xl py-1 z-50">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-[#ccc] hover:text-[#c0a060] hover:bg-[#222] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[#ccc] hover:text-[#c0a060] text-sm font-semibold uppercase tracking-wider transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3">
            <Link
              href="/shop"
              className="hidden sm:flex text-[#aaa] hover:text-[#c0a060] transition-colors p-1.5"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </Link>
            <Link
              href="/account"
              className="hidden sm:flex text-[#aaa] hover:text-[#c0a060] transition-colors p-1.5"
              aria-label="Account"
            >
              {user ? (
                <div className="w-7 h-7 rounded-full bg-[#b22222] flex items-center justify-center text-white text-xs font-bold">
                  {user.name.charAt(0)}
                </div>
              ) : (
                <User className="w-5 h-5" />
              )}
            </Link>
            <Link
              href="/account"
              className="hidden sm:flex text-[#aaa] hover:text-[#c0a060] transition-colors p-1.5"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
            </Link>
            <Link
              href="/cart"
              className="relative flex items-center gap-1.5 bg-[#b22222] hover:bg-[#9a1c1c] text-white px-3 py-2 rounded text-sm font-semibold transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#c0a060] text-[#1a1a1a] text-xs font-black w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden text-[#aaa] hover:text-white p-1.5"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#111] border-t border-[#2a2a2a] px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <div key={link.label}>
              <Link
                href={link.href}
                className="block py-2.5 text-[#ccc] hover:text-[#c0a060] font-semibold uppercase tracking-wider text-sm"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
              {link.children && (
                <div className="pl-4 space-y-1">
                  {link.children.slice(1).map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block py-1.5 text-[#888] hover:text-[#c0a060] text-sm"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-3 border-t border-[#2a2a2a] flex gap-4">
            <Link href="/account" className="text-[#aaa] hover:text-[#c0a060] text-sm" onClick={() => setMobileOpen(false)}>
              Account
            </Link>
            <Link href="/account" className="text-[#aaa] hover:text-[#c0a060] text-sm" onClick={() => setMobileOpen(false)}>
              Wishlist
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
