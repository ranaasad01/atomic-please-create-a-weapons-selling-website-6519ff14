"use client";

import { useState, useEffect } from "react";
import { Shield, AlertTriangle, X } from 'lucide-react';

export default function AgeVerificationModal() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const verified = sessionStorage.getItem("age-verified");
    if (!verified) {
      setShow(true);
    }
  }, []);

  const handleVerify = () => {
    sessionStorage.setItem("age-verified", "true");
    setShow(false);
  };

  const handleDecline = () => {
    window.location.href = "https://www.google.com";
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative bg-[#111] border border-[#333] rounded-lg max-w-lg w-full shadow-2xl overflow-hidden">
        {/* Red top bar */}
        <div className="bg-[#b22222] px-6 py-4 flex items-center gap-3">
          <Shield className="w-7 h-7 text-white flex-shrink-0" />
          <div>
            <h2 className="text-white font-black text-xl uppercase tracking-wider">
              Age Verification Required
            </h2>
            <p className="text-red-200 text-xs">IronForge Tactical Arms</p>
          </div>
        </div>

        <div className="px-6 py-6">
          {/* Warning */}
          <div className="flex items-start gap-3 bg-[#1a1a1a] border border-[#c0a060]/30 rounded p-4 mb-6">
            <AlertTriangle className="w-5 h-5 text-[#c0a060] flex-shrink-0 mt-0.5" />
            <div className="text-sm text-[#ccc] leading-relaxed">
              <strong className="text-[#c0a060] block mb-1">IMPORTANT NOTICE</strong>
              This website contains products that are regulated by federal, state, and local laws. You must be at least{" "}
              <strong className="text-white">18 years of age</strong> (21 for handguns) to purchase firearms and related products.
            </div>
          </div>

          <p className="text-[#aaa] text-sm leading-relaxed mb-6">
            By entering this site, you confirm that:
          </p>
          <ul className="space-y-2 mb-6">
            {[
              "You are 18 years of age or older",
              "You are legally permitted to purchase firearms in your jurisdiction",
              "You will comply with all applicable federal, state, and local laws",
              "You understand that all firearm purchases require an FFL transfer",
              "You will use all products lawfully and responsibly",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#ccc]">
                <span className="text-[#b22222] font-bold mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex gap-3">
            <button
              onClick={handleVerify}
              className="flex-1 bg-[#b22222] hover:bg-[#9a1c1c] text-white font-bold py-3 px-6 rounded uppercase tracking-wider text-sm transition-colors"
            >
              I Am 18+ — Enter Site
            </button>
            <button
              onClick={handleDecline}
              className="flex-1 bg-[#1a1a1a] hover:bg-[#222] text-[#888] hover:text-white border border-[#333] font-bold py-3 px-6 rounded uppercase tracking-wider text-sm transition-colors"
            >
              I Am Under 18
            </button>
          </div>

          <p className="text-[#555] text-xs text-center mt-4">
            This site uses cookies to remember your verification. By entering, you agree to our{" "}
            <a href="/faq" className="text-[#888] hover:text-[#c0a060] underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/faq" className="text-[#888] hover:text-[#c0a060] underline">
              Legal Disclaimer
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
