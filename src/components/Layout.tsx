import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="deep" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="NightNest"
          button={{
            text: "Shop the glow",
            href: "#parts"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="deep" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmark
          title="NightNest"
          media="image"
          fit
          columns={[
            {
              title: "Shop",
              links: [
                {
                  text: "Glowing Lights",
                  href: "#parts"
                },
                {
                  text: "Build a Bundle",
                  href: "#pricing"
                },
                {
                  text: "Cozy Gifts",
                  href: "#profile"
                }
              ]
            },
            {
              title: "Help",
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
                  href: "#"
                },
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Facebook",
                  href: "#"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 NightNest Inc.",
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
