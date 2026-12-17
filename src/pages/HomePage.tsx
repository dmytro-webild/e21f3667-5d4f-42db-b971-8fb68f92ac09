import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import PricingAxisColumns from "@/components/sections/pricing/PricingAxisColumns";
import BuyThreeGetOneBundleBuilder from "@/components/sections/bundle/BuyThreeGetOneBundleBuilder";
import GallerySinglePart from "@/components/sections/gallery/GallerySinglePart";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import NightNestProductGrid from "@/components/sections/product/NightNestProductGrid";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import MotionSensorNightLight from "@/components/models/MotionSensorNightLight";
import { getShopifyCheckoutUrl } from "@/utils/shopify";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <ModelStage
        model={<MotionSensorNightLight finish="walnut" />}
        scale={1.35}
      />

      {/* Hero Section */}
      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="NIGHT NEST"
          modelPose={{
            rx: 15,
            ry: 45,
            scale: 1.1,
          }}
          colorLabel="Finish"
          items={[
            { name: "Dark Walnut" },
            { name: "Light Oak" },
          ]}
          modelLabel="Best Seller"
          model="Motion Sensor Light"
          introDelay={0.2}
          media="model"
          productImageAlt="Motion Sensor Night Light softly glowing on a wood surface"
        />
      </div>

      {/* 6 Real Products Grid */}
      <div id="products-grid" data-webild-section="NightNestProductGrid" data-webild-section-id="NightNestProductGrid-1" data-section="products-grid">
        <NightNestProductGrid />
      </div>

      {/* Buy 3 Get 1 Free Bundle Builder Section */}
      <div id="bundle-builder" data-webild-section="BuyThreeGetOneBundleBuilder" data-webild-section-id="BuyThreeGetOneBundleBuilder-1" data-section="bundle-builder">
        <BuyThreeGetOneBundleBuilder />
      </div>

      {/* Best Seller Specs Ledger */}
      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="SPECS"
          title="LIGHT"
          script="Best Seller • Motion Sensor Night Light"
          items={[
            {
              title: "Mounting",
              type: "Magnetic Base",
              value: "No Drilling Needed"
            },
            {
              title: "Body Finish",
              type: "Real Wood",
              value: "Light Oak / Dark Walnut"
            },
            {
              title: "Shade",
              type: "Frosted Glow",
              value: "Warm 2700K Soft Light"
            },
            {
              title: "Smart Sensor",
              type: "PIR Detection",
              value: "120° / 4m Range"
            },
            {
              title: "Flashlight Mode",
              type: "Lift Off Base",
              value: "Portable Light"
            },
            {
              title: "Rechargeable",
              type: "USB Battery",
              value: "Up to 60 Days / Charge"
            },
            {
              title: "1 Light Pack",
              type: "Single Unit",
              value: "$19"
            },
            {
              title: "Buy 3 Get 1 Free",
              type: "4-Pack Bundle",
              value: "$57 ($14.25/ea)"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="model"
          productImageSrc="https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-models--night-light-walnut.webp"
          productImageAlt="Motion Sensor Night Light"
        />
      </div>

      {/* Best Seller Pack Offers */}
      <div id="pricing" data-webild-section="PricingAxisColumns" data-webild-section-id="PricingAxisColumns-1" data-section="pricing">
        <PricingAxisColumns
          counter="Special Offers"
          title="Best Seller Packs"
          description="Mix and match any NightNest products. The lowest-priced item is automatically free at checkout, plus free US shipping."
          items={[
            {
              name: "1 Light Pack",
              price: "$19",
              variantId: "68469503820020",
              description: "Perfect intro to cozy warm light.",
              features: [
                "1x Motion Sensor Night Light",
                "Magnetic wall dock",
                "USB charging cable",
                "Free US shipping"
              ],
              button: {
                text: "Add to cart ($19)",
                href: getShopifyCheckoutUrl("68469503820020", 1)
              }
            },
            {
              name: "2-Pack Set",
              price: "$34",
              variantId: "",
              description: "Cozy ambient light for two rooms.",
              features: [
                "2x Motion Sensor Night Lights",
                "Save $4 instantly",
                "Magnetic mounts included",
                "Free US shipping"
              ],
              button: {
                text: "Add to cart ($34)",
                href: getShopifyCheckoutUrl("", 1)
              }
            },
            {
              name: "Buy 3 Get 1 FREE (4-Pack)",
              price: "$57",
              variantId: "68469503918324",
              description: "Our most popular cozy bundle deal.",
              features: [
                "4x Motion Sensor Night Lights",
                "4th light 100% FREE",
                "Save $19 total",
                "Free US shipping"
              ],
              button: {
                text: "Unlock Free Light ($57)",
                href: getShopifyCheckoutUrl("68469503918324", 1)
              }
            }
          ]}
          model={{
            rx: -27,
            ry: 360,
            radius: 7,
            scale: 0.85,
            sm: {
              radius: 9
            }
          }}
          media="model"
        />
      </div>

      {/* Gallery Feature */}
      <div id="profile" data-webild-section="GallerySinglePart" data-webild-section-id="GallerySinglePart-1" data-section="profile">
        <GallerySinglePart
          counter="01 / 04"
          title="Frosted Warm Glow"
          script="Cozy NightNest Ambience"
          description="Natural wood dock with a magnetic mount and soft diffused warm light for cozy evening spaces."
          model={{
            ry: 360,
            rz: -90,
            rx: -108,
            radius: 4,
            scale: 2.1,
            y: -0.45,
            sm: {
              radius: 6,
              scale: 1.3,
              y: -0.3
            }
          }}
          media="model"
          productImageSrc="https://nightnest-2837.myshopify.com/cdn/shop/t/15/assets/nn-real--corridor.jpg"
          productImageAlt="NightNest light in hallway"
        />
      </div>

      {/* Customer Reviews */}
      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "The motion sensor light is perfect for my dark hallway at night. Soft warm light that turns on automatically.",
              name: "Grace Morales",
              role: "Verified Buyer"
            },
            {
              quote: "The magnetic wall spotlight is super easy to install, no drilling required. Remote control dimming is fantastic.",
              name: "Andre Fletcher",
              role: "Verified Buyer"
            },
            {
              quote: "The SnapSip magnetic wine glass is the coolest gift. Keeps wine cold for hours and the stem detaches easily.",
              name: "Hannah Sullivan",
              role: "Verified Buyer"
            },
            {
              quote: "WarmPod hand warmers are essential for cold winter walks. Love that it splits into two separate warmers!",
              name: "Callum Hughes",
              role: "Verified Buyer"
            }
          ]}
          model={{
            ry: 380,
            rx: -15,
            radius: 7,
            scale: 0.75,
            sm: {
              radius: 9
            }
          }}
          media="model"
        />
      </div>

      {/* FAQs */}
      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="NightNest FAQ"
          items={[
            {
              question: "Does it require drilling or tools?",
              answer: "No, every NightNest light includes a sleek magnetic mount with damage-free adhesive tape. Stick the base to any smooth wall and the light tube snaps right on."
            },
            {
              question: "How do I charge the Motion Sensor Night Light?",
              answer: "They feature a USB rechargeable battery. Simply lift the light tube off its magnetic dock and plug it in. A single charge lasts up to 60 days in motion mode."
            },
            {
              question: "How does the Buy 3 Get 1 Free offer work?",
              answer: "Simply add any 4 products across our store to your bundle. The 4th lowest-priced item automatically becomes FREE at checkout, and your order receives free US shipping."
            },
            {
              question: "What is your return policy & guarantee?",
              answer: "We offer a 30-day money-back guarantee. If you are not completely in love with your NightNest products, return them within 30 days for a full refund."
            }
          ]}
          model={{
            rx: -15,
            ry: 370,
            radius: 10,
            scale: 0.8,
            sm: {
              radius: 10,
              scale: 0.95
            }
          }}
          media="model"
        />
      </div>

      {/* Contact & Support */}
      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Get in Touch"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="model"
          details={[
            {
              label: "Email Support",
              value: "support@nightnest.com",
              href: "mailto:support@nightnest.com"
            },
            {
              label: "Phone",
              value: "+1 (800) 482-9381",
              href: "tel:+18004829381"
            },
            {
              label: "US Shipping",
              value: "Free US shipping on all orders"
            },
            {
              label: "Guarantee",
              value: "30-Day Money-Back Guarantee"
            }
          ]}
          nameLabel="Your Name"
          emailLabel="Your Email"
          messageLabel="How can we help?"
          submitText="Send Message"
          successText="Thank you. Our NightNest team will reply within 24 hours."
          sendingText="Sending..."
          errorText="Could not send. Please try again."
        />
      </div>
    </>
  );
}
