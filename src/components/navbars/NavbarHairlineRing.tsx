"use client";

import { motion, useReducedMotion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { SHOPIFY_SHOP_ALL } from "@/utils/shopify";
import { useCart } from "@/context/CartContext";

type Button = { text: string; href: string };

type NavbarHairlineRingProps = {
  brand?: string;
  logoSrc?: string;
  button?: Button;
};

const EASE = [0.19, 1, 0.22, 1] as const;

export default function NavbarHairlineRing({
  button = { text: "Shop the glow", href: SHOPIFY_SHOP_ALL },
}: NavbarHairlineRingProps) {
  const reduce = useReducedMotion();
  const { openCart, totalCount } = useCart();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE, delay: 0.1 }}
      className="fixed inset-x-0 top-0 z-50 flex flex-col"
    >
      {/* Top Banner */}
      <div className="bg-primary text-primary-foreground text-center text-xs font-semibold py-1.5 px-[var(--gutter)] tracking-wide shadow-sm flex items-center justify-center gap-2">
        <span className="inline-block size-1.5 rounded-full bg-primary-foreground animate-pulse" />
        <span>Buy 3, Get 1 FREE on everything + Free US Shipping</span>
      </div>

      {/* Main Navbar */}
      <nav aria-label="Main" className="bg-background/80 backdrop-blur-md border-b border-border text-foreground">
        <div className="mx-auto flex h-16 w-[var(--container)] items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 group">
            <svg className="size-6 text-accent group-hover:rotate-12 transition-transform duration-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2A9.91 9.91 0 0 0 9 2.46A10 10 0 0 1 9 21.54A10 10 0 1 0 12 2Z" />
              <path d="M19 4L19.5 6L21.5 6.5L19.5 7L19 9L18.5 7L16.5 6.5L18.5 6Z" fill="currentColor" className="text-accent/70" />
            </svg>
            <span className="text-xl font-bold tracking-tight [font-family:var(--font-heading)]">
              <span className="text-foreground">Night</span>
              <span className="text-accent">Nest</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground/80">
            <a href="#parts" className="hover:text-accent transition-colors">Our Lights</a>
            <a href="#products" className="hover:text-accent transition-colors">Products</a>
            <a href="#bundle" className="hover:text-accent transition-colors">Buy 3 Get 1 Bundle</a>
            <a href="#testimonials" className="hover:text-accent transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-accent transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-3">
            {/* Cart Button opening persistent basket drawer */}
            <button
              type="button"
              onClick={openCart}
              className="relative p-2.5 rounded-full border border-border hover:border-accent/50 bg-background/50 hover:bg-card text-foreground transition-all flex items-center justify-center group cursor-pointer"
              aria-label="View Shopping Basket"
            >
              <ShoppingBag className="size-5 text-accent group-hover:scale-110 transition-transform" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 size-5 rounded-full bg-primary text-primary-foreground font-bold text-[10px] flex items-center justify-center shadow-md animate-pulse">
                  {totalCount}
                </span>
              )}
            </button>

            {button && (
              <a href={button.href} className="btn-primary hidden sm:inline-flex">
                <span className="btn-label">{button.text}</span>
              </a>
            )}
          </div>
        </div>
      </nav>
    </motion.div>
  );
}
