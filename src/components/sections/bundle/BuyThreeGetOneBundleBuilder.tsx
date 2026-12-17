import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles, CheckCircle2, ShoppingCart, ArrowRight } from "lucide-react";
import Media from "@/components/kit/Media";
import { useCart } from "@/context/CartContext";

type BundleItem = {
  productId?: string;
  name: string;
  variantId: string;
  price: string;
  imageSrc: string;
  optionLabel: string;
};

const BUNDLE_CHOICES: BundleItem[] = [
  {
    productId: "snapsip",
    name: "SnapSip Wine Glass (Black)",
    variantId: "68781394231540",
    price: "$29.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--snapsip-black.webp",
    optionLabel: "Black",
  },
  {
    productId: "snapsip",
    name: "SnapSip Wine Glass (Pink)",
    variantId: "68781394329844",
    price: "$29.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--snapsip-black.webp",
    optionLabel: "Pink",
  },
  {
    productId: "snapsip",
    name: "SnapSip Wine Glass (Matte Brown)",
    variantId: "68781394264308",
    price: "$29.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--snapsip-black.webp",
    optionLabel: "Matte Brown",
  },
  {
    productId: "snapsip",
    name: "SnapSip Wine Glass (Green)",
    variantId: "68781394297076",
    price: "$29.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--snapsip-black.webp",
    optionLabel: "Green",
  },
  {
    productId: "snapsip",
    name: "SnapSip Wine Glass (Purple)",
    variantId: "68781394362612",
    price: "$29.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--snapsip-black.webp",
    optionLabel: "Purple",
  },
  {
    productId: "warmpod",
    name: "WarmPod Hand Warmer (Pink)",
    variantId: "68513330528500",
    price: "$34.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--warmpod-black.webp",
    optionLabel: "Pink",
  },
  {
    productId: "warmpod",
    name: "WarmPod Hand Warmer (Black)",
    variantId: "68513330462964",
    price: "$34.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--warmpod-black.webp",
    optionLabel: "Black",
  },
  {
    productId: "warmpod",
    name: "WarmPod Hand Warmer (White)",
    variantId: "68513330495732",
    price: "$34.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--warmpod-black.webp",
    optionLabel: "White",
  },
  {
    productId: "wall-spotlight",
    name: "Magnetic Wall Spotlight (1 Light)",
    variantId: "68542723555572",
    price: "$29.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--spotlight.webp",
    optionLabel: "1 Light",
  },
  {
    productId: "wall-spotlight",
    name: "Magnetic Wall Spotlight (2-Pack)",
    variantId: "68542723588340",
    price: "$49.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--spotlight.webp",
    optionLabel: "2-Pack",
  },
  {
    productId: "wall-spotlight",
    name: "Magnetic Wall Spotlight (3-Pack)",
    variantId: "",
    price: "$69.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--spotlight.webp",
    optionLabel: "3-Pack",
  },
  {
    productId: "wall-spotlight",
    name: "Magnetic Wall Spotlight (4-Pack)",
    variantId: "",
    price: "$84.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--spotlight.webp",
    optionLabel: "4-Pack",
  },
  {
    productId: "night-light",
    name: "Motion Sensor Night Light (1 Light)",
    variantId: "68469503820020",
    price: "$19.00",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--night-light-walnut.webp?_wi=2",
    optionLabel: "1 Light",
  },
  {
    productId: "night-light",
    name: "Motion Sensor Night Light (2-Pack)",
    variantId: "",
    price: "$34.00",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--night-light-walnut.webp?_wi=2",
    optionLabel: "2-Pack",
  },
  {
    productId: "night-light",
    name: "Motion Sensor Night Light (3-Pack)",
    variantId: "68469503885556",
    price: "$46.00",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--night-light-walnut.webp?_wi=2",
    optionLabel: "3-Pack",
  },
  {
    productId: "night-light",
    name: "Motion Sensor Night Light (4 Lights)",
    variantId: "68469503918324",
    price: "$57.00",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--night-light-walnut.webp?_wi=2",
    optionLabel: "Buy 3 Get 1 Free",
  },
];

const DEFAULT_SLOTS = [
  BUNDLE_CHOICES[0], // SnapSip Black (68781394231540)
  BUNDLE_CHOICES[5], // WarmPod Pink (68513330528500)
  BUNDLE_CHOICES[8], // Wall Spotlight 1 Light (68542723555572)
  BUNDLE_CHOICES[12], // Night Light 1 Light (68469503820020)
];

const EASE = [0.215, 0.61, 0.355, 1] as const;

export default function BuyThreeGetOneBundleBuilder() {
  const reduce = useReducedMotion();
  const [slots, setSlots] = useState<BundleItem[]>(DEFAULT_SLOTS);
  const { addToCart } = useCart();

  const handleSelectChoice = (slotIdx: number, choice: BundleItem) => {
    setSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = choice;
      return next;
    });
  };

  const handleAddBundleToCart = () => {
    slots.forEach((item) => {
      const priceVal = parseFloat(item.price.replace(/[^0-9.]/g, "")) || 29.99;
      addToCart({
        productId: item.productId || "bundle-item",
        variantId: item.variantId || undefined,
        name: item.name,
        optionLabel: item.optionLabel,
        price: priceVal,
        priceDisplay: item.price,
        imageSrc: item.imageSrc,
      });
    });
  };

  return (
    <section id="bundle" className="py-[var(--section-space)] bg-background text-foreground relative overflow-hidden border-y border-border/60">
      <div className="w-[var(--container)] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-[clamp(2.5rem,4vw,4rem)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-semibold mb-3">
            <Sparkles className="size-4" />
            <span>Buy 3, Get 1 FREE Automatic Shopify Discount</span>
          </div>
          <h2 className="text-[length:min(var(--text-h1),8vw)] font-light tracking-tight mt-2 mb-4 text-foreground [font-family:var(--font-heading)] uppercase">
            Build Your Bundle
          </h2>
          <p className="text-foreground/70 text-sm md:text-base leading-relaxed">
            Pick any 4 items below. The lowest-priced item is automatically 100% FREE in your Shopify checkout!
          </p>
        </div>

        {/* 4 Bundle Slots */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[var(--gap)] mb-8">
          {slots.map((selectedItem, slotIdx) => (
            <motion.div
              key={slotIdx}
              initial={reduce ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE, delay: slotIdx * 0.08 }}
              className={`kit-card group relative border rounded-[var(--radius-card)] p-4 flex flex-col justify-between transition-all ${
                slotIdx === 3
                  ? "border-accent/60 shadow-lg shadow-accent/5"
                  : "border-border hover:border-accent/30"
              }`}
            >
              {/* Badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-accent/80">
                  Item #{slotIdx + 1}
                </span>
                {slotIdx === 3 ? (
                  <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded-full bg-accent text-accent-foreground animate-pulse">
                    100% FREE
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-foreground/60">
                    {selectedItem.price}
                  </span>
                )}
              </div>

              {/* Product preview */}
              <div className="my-2 aspect-square flex items-center justify-center rounded-[var(--radius-card)] bg-background/60 p-3 border border-border/40">
                <Media
                  src={selectedItem.imageSrc}
                  alt={selectedItem.name}
                  className="max-h-28 w-auto object-contain drop-shadow-md"
                />
              </div>

              <div className="mt-2">
                <p className="text-xs font-bold truncate text-foreground mb-1 [font-family:var(--font-heading)]">
                  {selectedItem.name}
                </p>
                <p className="text-[10px] text-foreground/60 mb-3">
                  Option: {selectedItem.optionLabel}
                </p>

                {/* Dropdown / Selector for slot */}
                <select
                  value={selectedItem.variantId}
                  onChange={(e) => {
                    const choice = BUNDLE_CHOICES.find((c) => c.variantId === e.target.value);
                    if (choice) handleSelectChoice(slotIdx, choice);
                  }}
                  className="w-full text-xs bg-background text-foreground border border-border rounded-[var(--radius-sm)] px-2 py-1.5 focus:border-accent focus:outline-none cursor-pointer"
                >
                  {BUNDLE_CHOICES.map((choice) => (
                    <option key={choice.variantId} value={choice.variantId}>
                      {choice.name} ({choice.price})
                    </option>
                  ))}
                </select>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bundle Summary & Checkout Button */}
        <div className="kit-card border border-accent/40 rounded-[var(--radius-card)] p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="size-12 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center text-accent shrink-0">
              <ShoppingCart className="size-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground [font-family:var(--font-heading)] flex items-center gap-2">
                <span>4-Item Cozy Bundle Ready</span>
                <CheckCircle2 className="size-5 text-accent" />
              </h3>
              <p className="text-xs text-foreground/70 mt-0.5">
                Automatic Buy 3 Get 1 FREE applied in Shopify. Single checkout URL.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddBundleToCart}
            className="btn-primary px-8 py-3.5 text-base flex items-center gap-2 w-full md:w-auto justify-center text-center shadow-xl hover:scale-[1.02] transition-transform cursor-pointer"
          >
            <span className="btn-label font-bold tracking-wide">Add bundle to basket</span>
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
