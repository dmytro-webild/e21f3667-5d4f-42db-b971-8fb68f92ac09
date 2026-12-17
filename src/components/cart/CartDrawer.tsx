import { motion, AnimatePresence } from "motion/react";
import { X, Plus, Minus, Trash2, ShoppingBag, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getShopifyBundleCheckoutUrl, SHOPIFY_CART_PAGE } from "@/utils/shopify";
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

  // "Buy 3 Get 1 Free" progress calculations
  const remainder = totalCount % 4;
  const itemsNeededForNextFree = remainder === 0 && totalCount > 0 ? 0 : 4 - remainder;
  const progressPercent = totalCount >= 4 && remainder === 0 ? 100 : Math.min(100, Math.round((remainder / 4) * 100));

  // Build multi-item Shopify Checkout Link
  const checkoutItems = items
    .filter((item) => item.variantId)
    .map((item) => ({
      variantId: item.variantId!,
      quantity: item.quantity,
    }));

  const checkoutUrl =
    checkoutItems.length > 0
      ? getShopifyBundleCheckoutUrl(checkoutItems)
      : SHOPIFY_CART_PAGE;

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
            onClick={closeCart}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-md bg-card text-foreground shadow-2xl flex flex-col h-full border-l border-border font-sans"
          >
            {/* Fixed Header */}
            <div className="sticky top-0 z-20 bg-card/95 backdrop-blur-md px-6 py-4 border-b border-border flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-full bg-accent/15 border border-accent/30 text-accent">
                  <ShoppingBag className="size-5" />
                </div>
                <div>
                  <h2 className="text-lg font-light tracking-tight text-foreground uppercase [font-family:var(--font-heading)] flex items-center gap-2">
                    <span>Your Basket</span>
                    {totalCount > 0 && (
                      <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-primary text-primary-foreground font-sans lowercase">
                        {totalCount} {totalCount === 1 ? "item" : "items"}
                      </span>
                    )}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={closeCart}
                className="p-2 rounded-full text-foreground/60 hover:text-foreground hover:bg-background/80 transition-colors cursor-pointer"
                aria-label="Close basket"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Buy 3 Get 1 Free Progress Bar */}
            <div className="bg-background/80 px-6 py-3.5 border-b border-border/60 shrink-0">
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <div className="flex items-center gap-1.5 text-accent uppercase tracking-wider">
                  <Sparkles className="size-3.5" />
                  <span>Buy 3, Get 1 FREE Deal</span>
                </div>
                <span className="text-foreground/70">
                  {totalCount >= 4
                    ? `${Math.floor(totalCount / 4)} Free Item(s) Unlocked!`
                    : `${totalCount}/4 items`}
                </span>
              </div>

              <div className="w-full bg-border/60 rounded-full h-2 overflow-hidden my-1">
                <div
                  className="bg-accent h-full transition-all duration-500 rounded-full"
                  style={{ width: `${totalCount >= 4 ? 100 : progressPercent}%` }}
                />
              </div>

              <p className="text-[11px] text-foreground/70 mt-1.5 leading-tight">
                {totalCount === 0 && "Add 4 items to your basket to get 1 FREE!"}
                {totalCount > 0 && totalCount < 4 && (
                  <>Add <strong className="text-accent">{itemsNeededForNextFree} more</strong> item{itemsNeededForNextFree > 1 ? "s" : ""} to unlock 1 FREE item!</>
                )}
                {totalCount >= 4 && remainder > 0 && (
                  <>Add <strong className="text-accent">{itemsNeededForNextFree} more</strong> item{itemsNeededForNextFree > 1 ? "s" : ""} for another FREE item!</>
                )}
                {totalCount >= 4 && remainder === 0 && (
                  <span className="text-accent font-semibold">🎉 Buy 3 Get 1 FREE discount unlocked!</span>
                )}
              </p>
            </div>

            {/* Scrollable Item List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-border/40">
              {items.length === 0 ? (
                <div className="h-full min-h-[16rem] flex flex-col items-center justify-center text-center py-12 px-4">
                  <div className="size-16 rounded-full bg-background border border-border flex items-center justify-center text-foreground/40 mb-4">
                    <ShoppingBag className="size-8 text-accent/60" />
                  </div>
                  <h3 className="text-base font-light uppercase tracking-wide text-foreground mb-1 [font-family:var(--font-heading)]">
                    Your basket is empty
                  </h3>
                  <p className="text-xs text-foreground/60 max-w-[200px] leading-relaxed mb-6">
                    Pick any of our cozy lights or hand warmers to get started.
                  </p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="btn-primary text-xs"
                  >
                    <span className="btn-label">Browse Products</span>
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-3.5 items-start">
                    {/* Item Photo */}
                    <div className="size-16 rounded-[var(--radius-sm)] bg-background border border-border/60 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                      <Media
                        src={item.imageSrc}
                        alt={item.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    {/* Item Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-foreground leading-snug truncate [font-family:var(--font-heading)]">
                          {item.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-foreground/40 hover:text-red-400 transition-colors p-0.5 cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>

                      {/* Option / Color Tag */}
                      <div className="flex items-center gap-1.5 mt-1 mb-2 flex-wrap text-[11px] text-foreground/60">
                        {item.optionLabel && (
                          <span className="px-2 py-0.5 rounded-full bg-background border border-border/60 text-[10px]">
                            {item.optionLabel}
                          </span>
                        )}
                        {item.color && (
                          <span className="px-2 py-0.5 rounded-full bg-accent/10 border border-accent/30 text-accent font-semibold text-[10px]">
                            {item.color}
                          </span>
                        )}
                      </div>

                      {/* Price & Quantity controls */}
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-accent [font-family:var(--font-heading)]">
                          ${(item.price * item.quantity).toFixed(2)}
                          {item.quantity > 1 && (
                            <span className="text-[10px] text-foreground/50 font-normal ml-1">
                              (${item.price.toFixed(2)}/ea)
                            </span>
                          )}
                        </span>

                        <div className="flex items-center border border-border rounded-full bg-background overflow-hidden">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            className="px-2 py-1 text-foreground/70 hover:text-accent transition-colors cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="px-2 text-xs font-bold min-w-[1.25rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            className="px-2 py-1 text-foreground/70 hover:text-accent transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Sticky Bottom Section */}
            {items.length > 0 && (
              <div className="sticky bottom-0 bg-background/95 backdrop-blur-md px-6 py-4 border-t border-border/80 shrink-0 space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-foreground/70">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex items-center justify-between text-accent font-semibold">
                      <span className="flex items-center gap-1">
                        <Sparkles className="size-3" />
                        Buy 3 Get 1 FREE Discount
                      </span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-foreground/70">
                    <span className="flex items-center gap-1 text-emerald-400">
                      <ShieldCheck className="size-3.5" />
                      US Shipping
                    </span>
                    <span className="text-emerald-400 font-semibold">FREE</span>
                  </div>

                  <div className="pt-2 border-t border-border/40 flex items-center justify-between text-sm font-bold text-foreground">
                    <span>Total</span>
                    <span className="text-base text-accent [font-family:var(--font-heading)]">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Single Multi-Item Checkout Button */}
                <a
                  href={checkoutUrl}
                  target="_self"
                  className="btn-primary w-full justify-center text-center font-bold tracking-wide shadow-xl flex items-center gap-2"
                >
                  <span className="btn-label">Checkout ({totalCount} {totalCount === 1 ? "item" : "items"})</span>
                  <ArrowRight className="size-4" />
                </a>

                <div className="flex items-center justify-between text-[10px] text-foreground/50 pt-1">
                  <span>🔒 Secure Shopify Checkout</span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="hover:underline hover:text-foreground/80 cursor-pointer"
                  >
                    Clear basket
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
