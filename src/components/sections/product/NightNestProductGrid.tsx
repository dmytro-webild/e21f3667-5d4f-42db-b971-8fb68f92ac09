import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ExternalLink, ShoppingBag } from "lucide-react";
import Media from "@/components/kit/Media";
import { useCart } from "@/context/CartContext";
import {
  SHOPIFY_PRODUCTS,
  type ShopifyProduct,
} from "@/utils/shopify";

const EASE = [0.215, 0.61, 0.355, 1] as const;

function parsePrice(priceStr: string): number {
  const match = priceStr.match(/[\d.]+/);
  return match ? parseFloat(match[0]) : 19;
}

export default function NightNestProductGrid() {
  const reduce = useReducedMotion();
  const { addToCart } = useCart();

  // State for selected pack size index per product
  const [selectedPack, setSelectedPack] = useState<Record<string, number>>({
    "night-light": 0,
    "wall-spotlight": 0,
  });

  // State for selected color option name per product
  const [selectedColor, setSelectedColor] = useState<Record<string, string>>({
    "night-light": "Dark Walnut",
    "warmpod": "Black",
    "snapsip": "Black",
    "crystal-lamp": "Classic Clear",
  });

  // Helper to get active variant ID for a product
  const getActiveVariantId = (product: ShopifyProduct): string | null => {
    if (product.isComingSoon) return null;

    if (product.packOptions && product.packOptions.length > 0) {
      const activeIdx = selectedPack[product.id] ?? 0;
      return product.packOptions[activeIdx]?.id ?? product.packOptions[0].id;
    }

    if (product.colorOptions && product.colorOptions.length > 0) {
      const activeColorName = selectedColor[product.id] || product.colorOptions[0].name;
      const foundColor = product.colorOptions.find((c) => c.name === activeColorName);
      return foundColor?.variantId ?? product.colorOptions[0].variantId ?? null;
    }

    return null;
  };

  return (
    <section id="products" className="py-[var(--section-space)] bg-background text-foreground relative overflow-hidden">
      {/* Subtle ambient glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-[var(--container)] mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-[clamp(2.5rem,4vw,4rem)]">
          <span className="text-[length:var(--text-label)] uppercase tracking-widest text-accent font-semibold">
            Our Collection
          </span>
          <h2 className="text-[length:min(var(--text-h1),8vw)] font-light tracking-tight mt-2 mb-4 text-foreground [font-family:var(--font-heading)] uppercase">
            Pick Your Glow
          </h2>
          <p className="text-foreground/70 text-sm md:text-base leading-relaxed">
            Cozy lights and gifts for every night. Select your options below and check out directly on our official Shopify store.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)]">
          {SHOPIFY_PRODUCTS.map((product, index) => {
            const activePackIdx = selectedPack[product.id] ?? 0;
            const activePackOption = product.packOptions?.[activePackIdx];
            const currentPrice = activePackOption
              ? activePackOption.price
              : product.priceDisplay;
            const activeColorName = selectedColor[product.id] || product.colorOptions?.[0]?.name;

            return (
              <motion.div
                key={product.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE, delay: index * 0.08 }}
                className="kit-card group relative border border-border rounded-[var(--radius-card)] p-[clamp(1.25rem,2vw,1.75rem)] flex flex-col justify-between hover:border-accent/40 transition-all shadow-xl hover:shadow-accent/5"
              >
                <div>
                  {/* Header badges */}
                  <div className="flex items-center justify-between mb-4">
                    {product.isBestSeller ? (
                      <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-[var(--radius-button)] bg-primary text-primary-foreground">
                        Best Seller
                      </span>
                    ) : product.isComingSoon ? (
                      <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-[var(--radius-button)] bg-muted text-accent border border-accent/40">
                        Coming Soon
                      </span>
                    ) : (
                      <span className="px-3 py-1 text-[10px] font-medium uppercase tracking-wider rounded-[var(--radius-button)] bg-secondary text-secondary-foreground">
                        NightNest
                      </span>
                    )}
                    <span className="text-lg font-bold text-accent [font-family:var(--font-heading)]">
                      {currentPrice}
                    </span>
                  </div>

                  {/* Product Image - Clicking product card opens product page */}
                  <a
                    href={product.productUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative my-4 aspect-square flex items-center justify-center rounded-[var(--radius-card)] bg-background/60 p-4 border border-border/50 overflow-hidden group-hover:scale-[1.02] transition-transform cursor-pointer block"
                    title={`View ${product.name} on Shopify`}
                  >
                    <div className="absolute inset-0 bg-radial from-accent/20 via-accent/5 to-transparent rounded-full blur-xl group-hover:opacity-100 opacity-60 transition-opacity" />
                    <Media
                      src={product.imageSrc}
                      alt={product.name}
                      className="relative z-10 max-h-52 w-auto object-contain drop-shadow-2xl"
                    />
                  </a>

                  {/* Product Details */}
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-accent transition-colors [font-family:var(--font-heading)] flex items-center justify-between">
                      <a
                        href={product.productUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline flex items-center gap-1.5"
                      >
                        {product.name}
                        <ExternalLink className="size-4 opacity-40 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </h3>
                    <p className="text-xs text-foreground/70 leading-relaxed mb-4">
                      {product.description}
                    </p>

                    {/* Pack Selector if available */}
                    {product.packOptions && product.packOptions.length > 0 && (
                      <div className="mb-4">
                        <p className="text-[11px] font-semibold uppercase text-accent mb-2 tracking-wider">
                          Select Pack / Quantity:
                        </p>
                        <div className="grid grid-cols-2 gap-1.5">
                          {product.packOptions.map((opt, idx) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                setSelectedPack((prev) => ({
                                  ...prev,
                                  [product.id]: idx,
                                }))
                              }
                              className={`px-2 py-1.5 text-xs rounded-[var(--radius-sm)] border text-left transition-all cursor-pointer ${
                                activePackIdx === idx
                                  ? "bg-primary text-primary-foreground border-primary font-semibold shadow-sm"
                                  : "bg-background text-foreground/80 border-border hover:border-accent/40"
                              }`}
                            >
                              <div className="truncate">{opt.label}</div>
                              <div className="text-[10px] opacity-80">{opt.price}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Colors Selector if available */}
                    {product.colorOptions && product.colorOptions.length > 0 && (
                      <div className="mb-4 flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] text-foreground/50 mr-1">Colors:</span>
                        {product.colorOptions.map((c) => (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() =>
                              setSelectedColor((prev) => ({
                                ...prev,
                                [product.id]: c.name,
                              }))
                            }
                            className={`px-2.5 py-1 text-[10px] rounded-[var(--radius-sm)] border transition-all cursor-pointer ${
                              activeColorName === c.name
                                ? "bg-accent/20 border-accent text-accent font-semibold"
                                : "bg-background text-foreground/80 border-border hover:border-accent/40"
                            }`}
                          >
                            {c.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* CTA Button & View Product Link */}
                <div className="mt-4 pt-3 border-t border-border/40 flex flex-col gap-2">
                  {product.isComingSoon ? (
                    <button
                      disabled
                      className="btn-secondary w-full justify-center opacity-40 cursor-not-allowed"
                    >
                      <span className="btn-label">Coming soon</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const activePackIdx = selectedPack[product.id] ?? 0;
                        const activePackOption = product.packOptions?.[activePackIdx];
                        const activeColorName = selectedColor[product.id] || product.colorOptions?.[0]?.name;
                        const activeVariantId = getActiveVariantId(product);
                        const priceStr = activePackOption ? activePackOption.price : product.priceDisplay;
                        const priceVal = parsePrice(priceStr);

                        addToCart({
                          productId: product.id,
                          variantId: activeVariantId || undefined,
                          name: product.name,
                          optionLabel: activePackOption?.label,
                          color: activeColorName,
                          price: priceVal,
                          priceDisplay: priceStr,
                          imageSrc: product.imageSrc,
                        });
                      }}
                      className="btn-primary w-full justify-center text-center cursor-pointer flex items-center gap-2"
                    >
                      <ShoppingBag className="size-4" />
                      <span className="btn-label">Add to cart • {currentPrice}</span>
                    </button>
                  )}

                  <a
                    href={product.productUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-center text-foreground/50 hover:text-accent transition-colors flex items-center justify-center gap-1 py-1"
                  >
                    <span>View product on Shopify</span>
                    <ExternalLink className="size-3" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
