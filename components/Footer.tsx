"use client";

import Link from "next/link";
import { Target, Mail, Phone, MapPin, Shield, AlertTriangle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0d0d0d] border-t border-[#2a2a2a] mt-auto">
      {/* Legal Banner */}
      <div className="bg-[#1a1a1a] border-b border-[#333] py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3 text-xs text-[#888]">
          <AlertTriangle className="w-4 h-4 text-[#c0a060] flex-shrink-0" />
          <p>
            <strong className="text-[#c0a060]">LEGAL NOTICE:</strong> All firearms purchases require a valid FFL transfer. You must be 18+ for long guns and 21+ for handguns. All sales subject to federal, state, and local laws. IronForge Tactical Arms is not responsible for unlawful use of purchased products.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#b22222] rounded flex items-center justify-center">
                <Target className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-black text-lg tracking-wider uppercase">
                IRON<span className="text-[#c0a060]">FORGE</span>
              </span>
            </Link>
            <p className="text-[#666] text-sm leading-relaxed mb-4">
              America&apos;s premier tactical arms dealer. Serving law enforcement, military veterans, and responsible civilians since 2008.
            </p>
            <div className="flex items-center gap-2 text-[#888] text-sm mb-2">
              <Shield className="w-4 h-4 text-[#c0a060]" />
              <span>FFL Licensed Dealer #1-23-456-78-9A</span>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-4">Shop</h4>
            <ul className="space-y-2">
              {[
                { label: "All Products", href: "/shop" },
                { label: "Firearms", href: "/shop?category=firearms" },
                { label: "Knives & Blades", href: "/shop?category=knives" },
                { label: "Ammunition", href: "/shop?category=ammunition" },
                { label: "Accessories", href: "/shop?category=accessories" },
                { label: "Sale Items", href: "/shop?badge=sale" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[#888] hover:text-[#c0a060] text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-4">Account</h4>
            <ul className="space-y-2">
              {[
                { label: "My Account", href: "/account" },
                { label: "Order History", href: "/account/orders" },
                { label: "Wishlist", href: "/account" },
                { label: "Login", href: "/login" },
                { label: "Register", href: "/register" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[#888] hover:text-[#c0a060] text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-[#888] text-sm">
                <MapPin className="w-4 h-4 text-[#c0a060] mt-0.5 flex-shrink-0" />
                <span>1847 Armory Road, Phoenix, AZ 85001</span>
              </li>
              <li className="flex items-center gap-2 text-[#888] text-sm">
                <Phone className="w-4 h-4 text-[#c0a060] flex-shrink-0" />
                <a href="tel:+18005551847" className="hover:text-[#c0a060] transition-colors">
                  1-800-555-1847
                </a>
              </li>
              <li className="flex items-center gap-2 text-[#888] text-sm">
                <Mail className="w-4 h-4 text-[#c0a060] flex-shrink-0" />
                <a href="mailto:support@ironforge.com" className="hover:text-[#c0a060] transition-colors">
                  support@ironforge.com
                </a>
              </li>
            </ul>
            <div className="mt-4 space-y-1">
              <Link href="/faq" className="block text-[#888] hover:text-[#c0a060] text-sm transition-colors">
                FAQ & Legal
              </Link>
              <Link href="/about" className="block text-[#888] hover:text-[#c0a060] text-sm transition-colors">
                About Us
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#2a2a2a] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#555] text-xs">
            © {new Date().getFullYear()} IronForge Tactical Arms. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-[#555]">
            <Link href="/faq" className="hover:text-[#888] transition-colors">Privacy Policy</Link>
            <Link href="/faq" className="hover:text-[#888] transition-colors">Terms of Service</Link>
            <Link href="/faq" className="hover:text-[#888] transition-colors">Legal Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
