export const SHOPIFY_STORE_BASE = "https://nightnest-2837.myshopify.com";
export const SHOPIFY_SHOP_ALL = `${SHOPIFY_STORE_BASE}/collections/all`;
export const SHOPIFY_CART_PAGE = `${SHOPIFY_STORE_BASE}/cart`;

export interface ProductVariant {
  id: string; // Variant ID
  label: string; // Option name e.g. "1 Light", "Black", etc.
  price: string;
}

export interface ShopifyProduct {
  id: string;
  name: string;
  productUrl: string;
  description: string;
  priceDisplay: string;
  isBestSeller?: boolean;
  isComingSoon?: boolean;
  imageSrc: string;
  colorOptions?: { name: string; variantId?: string }[];
  packOptions?: ProductVariant[];
}

export const SHOPIFY_PRODUCTS: ShopifyProduct[] = [
  {
    id: "night-light",
    name: "Motion Sensor Night Light",
    productUrl: `${SHOPIFY_STORE_BASE}/products/motion-sensor-night-light-wireless-rechargeable-magnetic`,
    description: "Wood + frosted glow tube, Light Oak or Dark Walnut. Turns on when you walk by, sticks on with a magnet (no drilling), lifts off to use as a flashlight, USB rechargeable.",
    priceDisplay: "from $19",
    isBestSeller: true,
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--night-light-walnut.webp?_wi=2",
    colorOptions: [
      { name: "Dark Walnut" },
      { name: "Light Oak" }
    ],
    packOptions: [
      { id: "68469503820020", label: "1 Light", price: "$19" },
      { id: "68469503852788", label: "2-Pack", price: "$34" },
      { id: "68469503885556", label: "3-Pack", price: "$46" },
      { id: "68469503918324", label: "Buy 3 Get 1 Free (4 Lights)", price: "$57" },
    ],
  },
  {
    id: "wall-spotlight",
    name: "Magnetic Wall Spotlight",
    productUrl: `${SHOPIFY_STORE_BASE}/products/magnetic-wall-spotlight-matte-black`,
    description: "Matte black, wireless, rechargeable, comes with a remote, 360° turning head, 3 light colors, about 24 hours per charge.",
    priceDisplay: "from $29.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--spotlight.webp",
    packOptions: [
      { id: "68542723555572", label: "1 Light", price: "$29.99" },
      { id: "68542723588340", label: "2-Pack", price: "$49.99" },
      { id: "68542723621108", label: "3-Pack", price: "$69.99" },
      { id: "68542723653876", label: "4-Pack", price: "$84.99" },
    ],
  },
  {
    id: "warmpod",
    name: "WarmPod 2-in-1 Hand Warmers",
    productUrl: `${SHOPIFY_STORE_BASE}/products/warmpod-2-in-1-rechargeable-hand-warmers-magnetic-3-heat-levels`,
    description: "Magnetic, splits into two warmers, 3 heat levels. USB rechargeable pocket-size warmth.",
    priceDisplay: "$34.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--warmpod-black.webp",
    colorOptions: [
      { name: "Black", variantId: "68513330462964" },
      { name: "White", variantId: "68513330495732" },
      { name: "Pink", variantId: "68513330528500" },
    ],
  },
  {
    id: "snapsip",
    name: "SnapSip Magnetic Wine Glass",
    productUrl: `${SHOPIFY_STORE_BASE}/products/snapsip-magnetic-wine-glass`,
    description: "Insulated glass & stem. The stem snaps off with a magnet so it becomes a tumbler. Includes lid.",
    priceDisplay: "$29.99",
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--snapsip-black.webp",
    colorOptions: [
      { name: "Black", variantId: "68781394231540" },
      { name: "Matte Brown", variantId: "68781394264308" },
      { name: "Green", variantId: "68781394297076" },
      { name: "Pink", variantId: "68781394329844" },
      { name: "Purple", variantId: "68781394362612" },
    ],
  },
  {
    id: "star-projector",
    name: "Star Projector",
    productUrl: `${SHOPIFY_STORE_BASE}/products/star-projector`,
    description: "Rotating galaxy night light. Transforms any ceiling into a serene field of stars.",
    priceDisplay: "from $16.99",
    isComingSoon: true,
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--star.webp",
  },
  {
    id: "crystal-lamp",
    name: "Crystal Glow Lamp",
    productUrl: `${SHOPIFY_STORE_BASE}/products/crystal-glow-lamp`,
    description: "Cordless rechargeable touch table lamp. Prism glow effect with remote control.",
    priceDisplay: "from $34.99",
    isComingSoon: true,
    imageSrc: "https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--crystal-classic-clear.webp",
  },
];

export function getShopifyCheckoutUrl(variantId: string, quantity = 1): string {
  return `${SHOPIFY_STORE_BASE}/cart/${variantId}:${quantity}`;
}

export function getShopifyBundleCheckoutUrl(items: { variantId: string; quantity: number }[]): string {
  if (items.length === 0) return SHOPIFY_CART_PAGE;
  const cartString = items.map((item) => `${item.variantId}:${item.quantity}`).join(",");
  return `${SHOPIFY_STORE_BASE}/cart/${cartString}`;
}
