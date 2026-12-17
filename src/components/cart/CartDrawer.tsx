import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ShoppingBag, Plus, Minus, Trash2, Sparkles, CheckCircle2, ShieldCheck, Truck, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Media from "@/components/kit/Media";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalCount,
    subtotal,
    discount,
    total,
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      clearCart();
    }, 1200);
  };

  const closeAndReset = () => {
    closeCart();
    setTimeout(() => setCheckoutComplete(false), 300);
  };

  const itemsNeededForFree = 4 - (totalCount % 4);
  const hasFreeItem = totalCount >= 4;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeAndReset}
            className="fixed inset-0 bg-background/80 backdrop-blur-md"
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="relative w-full max-w-md h-full bg-background border-l border-foreground/15 text-foreground shadow-2xl flex flex-col z-10 overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-foreground/15 flex items-center justify-between bg-background">
              <div className="flex items-center gap-3">
                <div className="relative p-2.5 border border-foreground/20 text-accent bg-background/50">
                  <ShoppingBag className="size-5" />
                  {totalCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 size-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                      {totalCount}
                    </span>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <svg width="7" height="7" viewBox="0 0 8 8" fill="none" className="text-accent shrink-0">
                      <path fill="currentColor" d="M3.5 0h1v8h-1z" />
                      <path fill="currentColor" d="M8 3.5v1H0v-1z" />
                    </svg>
                    <h2 className="text-base font-light uppercase tracking-[0.05em] text-foreground [font-family:var(--font-heading)]">
                      Your Glow Cart
                    </h2>
                  </div>
                  <p className="text-[length:var(--text-label)] text-foreground/40 uppercase tracking-wider mt-0.5">
                    {totalCount === 0
                      ? "Your cart is empty"
                      : `${totalCount} item${totalCount > 1 ? "s" : ""} selected`}
                  </p>
                </div>
              </div>
              <button
                onClick={closeAndReset}
                className="p-2 border border-foreground/20 text-foreground/60 hover:text-foreground hover:border-foreground/50 transition-colors"
                aria-label="Close cart"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Promo banner */}
            <div className="bg-accent/10 border-b border-foreground/15 px-6 py-3 text-xs flex items-center gap-2.5">
              <Sparkles className="size-4 text-accent shrink-0" />
              <div className="flex-1 text-foreground/90">
                {hasFreeItem ? (
                  <span className="font-semibold text-accent">
                    🎉 Buy 3, Get 1 FREE discount applied!
                  </span>
                ) : itemsNeededForFree === 4 ? (
                  <span>
                    Add <strong className="text-accent font-semibold">4 items</strong> to get 1 FREE!
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-accent font-semibold">{itemsNeededForFree} more item{itemsNeededForFree > 1 ? "s" : ""}</strong> to get 1 FREE!
                  </span>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-background">
              {checkoutComplete ? (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-12 text-center flex flex-col items-center justify-center space-y-4"
                >
                  <div className="size-16 border border-accent/40 bg-accent/10 text-accent flex items-center justify-center">
                    <CheckCircle2 className="size-8" />
                  </div>
                  <h3 className="text-xl font-light uppercase tracking-[0.05em] text-foreground [font-family:var(--font-heading)]">
                    Order Received!
                  </h3>
                  <p className="text-xs text-foreground/70 max-w-xs leading-relaxed">
                    Thank you for choosing NightNest! Your warm light order is being prepared with care and free shipping.
                  </p>
                  <button
                    onClick={closeAndReset}
                    className="btn-primary mt-4"
                  >
                    <span className="btn-label">Back to Shop</span>
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center flex flex-col items-center justify-center space-y-4">
                  <div className="size-16 border border-foreground/20 text-foreground/30 flex items-center justify-center">
                    <ShoppingBag className="size-7" />
                  </div>
                  <h3 className="text-sm font-light uppercase tracking-[0.05em] text-foreground/80 [font-family:var(--font-heading)]">
                    Your cart is looking a little dark
                  </h3>
                  <p className="text-xs text-foreground/50 max-w-xs">
                    Explore our collection of cozy lights and gifts to illuminate your night.
                  </p>
                  <button
                    onClick={closeCart}
                    className="btn-primary text-xs mt-2"
                  >
                    <span className="btn-label">Browse Products</span>
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3.5 border border-foreground/15 bg-background hover:border-foreground/30 transition-all group"
                  >
                    <div className="relative size-20 border border-foreground/15 bg-background/60 p-2 shrink-0 flex items-center justify-center overflow-hidden">
                      <Media
                        src={item.imageSrc}
                        alt={item.name}
                        className="relative z-10 max-h-16 w-auto object-contain"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-foreground truncate [font-family:var(--font-heading)]">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-foreground/40 hover:text-red-400 p-1 transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                        {item.optionLabel && (
                          <p className="text-[11px] text-accent font-medium mt-0.5">
                            {item.optionLabel}
                          </p>
                        )}
                        {item.color && (
                          <p className="text-[10px] text-foreground/50">
                            Color: {item.color}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-foreground/20 bg-background">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="px-2 py-1 text-foreground/70 hover:text-foreground hover:bg-foreground/10 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="px-2.5 py-1 text-xs font-semibold text-foreground">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="px-2 py-1 text-foreground/70 hover:text-foreground hover:bg-foreground/10 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>

                        <span className="text-sm font-light text-accent [font-family:var(--font-heading)] tracking-wide">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {!checkoutComplete && items.length > 0 && (
              <div className="p-6 border-t border-foreground/15 bg-background space-y-3.5">
                <div className="space-y-2 text-xs text-foreground/70">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-accent font-semibold">
                      <span className="flex items-center gap-1">
                        <Sparkles className="size-3" /> Buy 3 Get 1 FREE
                      </span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1">
                      <Truck className="size-3.5 text-accent" /> US Shipping
                    </span>
                    <span className="text-emerald-400 font-semibold uppercase text-[10px] tracking-wider bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5">
                      FREE
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-foreground/15 flex justify-between items-baseline">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground">Total</span>
                    <p className="text-[10px] text-foreground/40 mt-0.5">Taxes included at checkout</p>
                  </div>
                  <span className="text-2xl font-light text-accent [font-family:var(--font-heading)]">
                    ${total.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="btn-primary w-full justify-center text-sm py-3 mt-2"
                >
                  {isCheckingOut ? (
                    <div className="flex items-center gap-2">
                      <div className="size-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      <span>Processing...</span>
                    </div>
                  ) : (
                    <span className="btn-label flex items-center justify-center gap-2">
                      <span>Checkout • ${total.toFixed(2)}</span>
                      <ArrowRight className="size-4" />
                    </span>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-foreground/40 uppercase tracking-wider pt-1">
                  <ShieldCheck className="size-3.5 text-accent/70" />
                  <span>30-Day Guarantee • 256-Bit SSL Encryption</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
