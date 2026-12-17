import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import { useCart } from "@/context/CartContext";

type Product = {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  priceDisplay: string;
  isBestSeller?: boolean;
  isComingSoon?: boolean;
  imageSrc: string;
  options?: { label: string; price: string }[];
  colors?: string[];
};

const NIGHTNEST_PRODUCTS: Product[] = [
  {
    id: "night-light",
    name: "Motion Sensor Night Light",
    tagline: "Best Seller • Hero Product",
    description: "Wood + frosted glow tube, Light Oak or Dark Walnut. Turns on when you walk by, sticks on with a magnet (no drilling), lifts off to use as a flashlight, USB rechargeable.",
    priceDisplay: "from $19",
    isBestSeller: true,
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--night-light-walnut.webp?_wi=2",
    colors: ["Dark Walnut", "Light Oak"],
    options: [
      { label: "1 Light", price: "$19" },
      { label: "2-Pack", price: "$34" },
      { label: "3-Pack", price: "$46" },
      { label: "Buy 3 Get 1 Free (4 Lights)", price: "$57" },
    ],
  },
  {
    id: "wall-spotlight",
    name: "Magnetic Wall Spotlight",
    description: "Matte black, wireless, rechargeable, comes with a remote, 360° turning head, 3 light colors, about 24 hours per charge.",
    priceDisplay: "from $29.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--spotlight.webp",
    options: [
      { label: "1 Light", price: "$29.99" },
      { label: "2-Pack", price: "$49.99" },
      { label: "3-Pack", price: "$69.99" },
      { label: "4-Pack", price: "$84.99" },
    ],
  },
  {
    id: "warmpod",
    name: "WarmPod 2-in-1 Hand Warmers",
    description: "Magnetic, splits into two warmers, 3 heat levels. USB rechargeable pocket-size warmth.",
    priceDisplay: "$34.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--warmpod-black.webp",
    colors: ["Black", "White", "Pink"],
    options: [{ label: "Standard Set", price: "$34.99" }],
  },
  {
    id: "snapsip",
    name: "SnapSip Magnetic Wine Glass",
    description: "Insulated glass & stem. The stem snaps off with a magnet so it becomes a tumbler. Includes lid.",
    priceDisplay: "$29.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--snapsip-black.webp",
    colors: ["Black", "Matte Brown", "Green", "Pink", "Purple"],
    options: [{ label: "Single Glass + Lid", price: "$29.99" }],
  },
  {
    id: "star-projector",
    name: "Star Projector",
    description: "Rotating galaxy night light. Transforms any ceiling into a serene field of stars.",
    priceDisplay: "from $16.99",
    isComingSoon: true,
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--star.webp",
  },
  {
    id: "crystal-lamp",
    name: "Crystal Glow Lamp",
    description: "Cordless rechargeable touch table lamp. Prism glow effect with remote control.",
    priceDisplay: "from $34.99",
    isComingSoon: true,
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--crystal-classic-clear.webp",
    colors: ["Classic Clear", "Rose Pink", "16 Colors + Remote"],
  },
];

const EASE = [0.215, 0.61, 0.355, 1] as const;

export default function NightNestProductGrid() {
  const reduce = useReducedMotion();
  const { addToCart } = useCart();

  const [selectedPack, setSelectedPack] = useState<Record<string, number>>({
    "night-light": 0,
    "wall-spotlight": 0,
  });

  const [selectedColor, setSelectedColor] = useState<Record<string, string>>({
    "night-light": "Dark Walnut",
    "warmpod": "Black",
    "snapsip": "Black",
    "crystal-lamp": "Classic Clear",
  });

  const handleAddToCart = (product: Product) => {
    const activePackIdx = selectedPack[product.id] ?? 0;
    const option = product.options?.[activePackIdx];
    const priceStr = option?.price ?? product.priceDisplay;
    const rawPrice = parseFloat(priceStr.replace(/[^0-9.]/g, "")) || 0;
    const color = selectedColor[product.id] || product.colors?.[0];

    addToCart({
      productId: product.id,
      name: product.name,
      optionLabel: option?.label,
      color,
      price: rawPrice,
      priceDisplay: priceStr,
      imageSrc: product.imageSrc,
    });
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
            Little lights and warm things for the best part of the day. Mix any 4 items and the lowest-priced item is automatically free.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)]">
          {NIGHTNEST_PRODUCTS.map((product, index) => {
            const activePackIdx = selectedPack[product.id] ?? 0;
            const currentPrice = product.options
              ? product.options[activePackIdx]?.price
              : product.priceDisplay;
            const currentColor = selectedColor[product.id] || product.colors?.[0];

            return (
              <motion.div
                key={product.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE, delay: index * 0.08 }}
                className="kit-card group relative border border-border rounded-[var(--radius-card)] p-[clamp(1.25rem,2vw,1.75rem)] flex flex-col justify-between hover:border-accent/40 transition-all shadow-xl hover:shadow-accent/5"
              >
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

                {/* Product Image with Warm Glow behind */}
                <div className="relative my-4 aspect-square flex items-center justify-center rounded-[var(--radius-card)] bg-background/60 p-4 border border-border/50 overflow-hidden group-hover:scale-[1.02] transition-transform">
                  <div className="absolute inset-0 bg-radial from-accent/20 via-accent/5 to-transparent rounded-full blur-xl group-hover:opacity-100 opacity-60 transition-opacity" />
                  <Media
                    src={product.imageSrc}
                    alt={product.name}
                    className="relative z-10 max-h-52 w-auto object-contain drop-shadow-2xl"
                  />
                </div>

                {/* Product Details */}
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors [font-family:var(--font-heading)]">
                    {product.name}
                  </h3>
                  <p className="text-xs text-foreground/70 leading-relaxed mb-4">
                    {product.description}
                  </p>

                  {/* Pack Selector if available */}
                  {product.options && product.options.length > 1 && (
                    <div className="mb-4">
                      <p className="text-[11px] font-semibold uppercase text-accent mb-2 tracking-wider">
                        Select Option:
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {product.options.map((opt, idx) => (
                          <button
                            key={opt.label}
                            onClick={() =>
                              setSelectedPack((prev) => ({
                                ...prev,
                                [product.id]: idx,
                              }))
                            }
                            className={`px-2 py-1.5 text-xs rounded-[var(--radius-sm)] border text-left transition-all ${
                              activePackIdx === idx
                                ? "bg-primary text-primary-foreground border-primary font-semibold"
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

                  {/* Colors if available */}
                  {product.colors && (
                    <div className="mb-4 flex items-center gap-1.5 flex-wrap">
                      <span className="text-[11px] text-foreground/50 mr-1">Colors:</span>
                      {product.colors.map((c) => (
                        <button
                          key={c}
                          onClick={() =>
                            setSelectedColor((prev) => ({
                              ...prev,
                              [product.id]: c,
                            }))
                          }
                          className={`px-2.5 py-1 text-[10px] rounded-[var(--radius-sm)] border transition-all ${
                            currentColor === c
                              ? "bg-accent/20 border-accent text-accent font-semibold"
                              : "bg-background text-foreground/80 border-border hover:border-accent/40"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* CTA Button */}
                  {product.isComingSoon ? (
                    <button
                      disabled
                      className="btn-secondary w-full justify-center mt-2 opacity-40 cursor-not-allowed"
                    >
                      <span className="btn-label">Coming Soon</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="btn-primary w-full justify-center mt-2"
                    >
                      <span className="btn-label">Add to cart • {currentPrice}</span>
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
