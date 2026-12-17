import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";
import CartDrawer from "@/components/cart/CartDrawer";
import { SHOPIFY_SHOP_ALL, SHOPIFY_CART_PAGE } from "@/utils/shopify";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="deep" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="NightNest"
          button={{
            text: "Shop the glow",
            href: SHOPIFY_SHOP_ALL
          }}
        />
      </header>
      <main className="flex-grow pt-[5.5rem]" data-button="solid" data-card="deep" data-pattern="none">
        <Outlet />
      </main>
      <CartDrawer />
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmark
          title="NIGHT NEST"
          media="image"
          fit
          columns={[
            {
              title: "Shop",
              links: [
                {
                  text: "Shop All Products",
                  href: SHOPIFY_SHOP_ALL
                },
                {
                  text: "Motion Night Light",
                  href: "#parts"
                },
                {
                  text: "Buy 3 Get 1 Bundle",
                  href: "#bundle"
                },
                {
                  text: "Shopify Cart",
                  href: SHOPIFY_CART_PAGE
                }
              ]
            },
            {
              title: "Help & Info",
              links: [
                {
                  text: "Customer Reviews",
                  href: "#testimonials"
                },
                {
                  text: "Shipping & FAQ",
                  href: "#faq"
                },
                {
                  text: "Contact Support",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Social",
              links: [
                {
                  text: "TikTok",
                  href: "https://tiktok.com"
                },
                {
                  text: "Instagram",
                  href: "https://instagram.com"
                },
                {
                  text: "Facebook",
                  href: "https://facebook.com"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 NightNest Inc. All rights reserved.",
              href: "#hero"
            },
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
