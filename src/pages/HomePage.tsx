import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import PricingAxisColumns from "@/components/sections/pricing/PricingAxisColumns";
import GallerySinglePart from "@/components/sections/gallery/GallerySinglePart";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/lightbulb/model.661be3361425.glb"
        scale={1.32}
      />

      <LoaderRingProgress

      />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="NEST 01"
          modelPose={{}}
          colorLabel="Finish"
          items={[
            {
              name: "Warm Oak"
            }
          ]}
          modelLabel="Model"
          model="NN-01"
          introDelay={2.6}
          media="model"
          productImageAlt="Warm oak motion sensor night light softly lit on a table"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="SPECS"
          title="NIGHT"
          items={[
            {
              title: "Mount",
              type: "Magnetic",
              value: "No Drill"
            },
            {
              title: "Body",
              type: "Material",
              value: "Solid Oak"
            },
            {
              title: "Shade",
              type: "Diffuser",
              value: "Frosted"
            },
            {
              title: "Sensor",
              type: "Detection",
              value: "120 Deg"
            },
            {
              title: "Battery",
              type: "USB Power",
              value: "500 mAh"
            },
            {
              title: "Light Mode",
              type: "Switch",
              value: "Auto / On"
            },
            {
              title: "Glow Temp",
              type: "Warm Amber",
              value: "2700K"
            },
            {
              title: "Pricing",
              type: "Single Pack",
              value: "$19"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="image"
          productImageSrc="https://storage.googleapis.com/webild/users/user_3NVruAVAHOc9hW4dawLLk9eIeUO/uploaded-1797344062895-7vjnl73u.jpg"
          productImageAlt="NIGHT"
        />
      </div>

      <div id="pricing" data-webild-section="PricingAxisColumns" data-webild-section-id="PricingAxisColumns-1" data-section="pricing">
        <PricingAxisColumns
          counter="Special Offer"
          title="Bundle Deals"
          description="Pick your lights and save. Add three items to get your fourth product completely free."
          items={[
            {
              name: "Single Light",
              price: "$19",
              description: "Perfect intro to cozy warm light.",
              features: [
                "Magnetic mount",
                "USB rechargeable",
                "Free US shipping"
              ],
              button: {
                text: "Add to bundle",
                href: "#parts"
              }
            },
            {
              name: "2-Pack Set",
              price: "$34",
              description: "Cozy ambient light for two rooms.",
              features: [
                "Two night lights",
                "Save $14 total",
                "Free US shipping"
              ],
              button: {
                text: "Add to bundle",
                href: "#parts"
              }
            },
            {
              name: "4-Pack Bundle",
              price: "$57",
              description: "Buy 3 items and get 1 free.",
              features: [
                "Four night lights",
                "4th light free",
                "Free US shipping"
              ],
              button: {
                text: "Unlock Gift",
                href: "#parts"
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

      <div id="profile" data-webild-section="GallerySinglePart" data-webild-section-id="GallerySinglePart-1" data-section="profile">
        <GallerySinglePart
          counter="01 / 04"
          title="Frosted Glow"
          description="Solid natural wood dock with a magnetic mount and soft diffused warm light for cozy evening spaces."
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
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/decorative-heart-stack-books-with-bokeh-concept-valentine-s-day-home-comfort_169016-9933.jpg"
          productImageAlt="Decorative heart and a stack of books with bokeh. The concept of Valentine's day and home comfort."
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "The motion sensor light is perfect for my dark hallway at night.",
              name: "Grace Morales",
              role: "Homeowner"
            },
            {
              quote: "The magnetic base mount is super strong and holds firmly anywhere.",
              name: "Andre Fletcher",
              role: "Tech enthusiast"
            },
            {
              quote: "The SnapSip glass is the coolest gadget. Keeps wine cold for hours.",
              name: "Hannah Sullivan",
              role: "Wine lover"
            },
            {
              quote: "My kids sleep so much better with the soft warm glow in their room.",
              name: "Callum Hughes",
              role: "Parent"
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
          media="image"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="NightNest FAQ"
          items={[
            {
              question: "Does it require drilling?",
              answer: "No, it is magnetic. Every light includes a sleek mount with damage-free adhesive tape. Stick the base to any smooth wall and the light tube snaps right on."
            },
            {
              question: "How do I charge the light?",
              answer: "They feature a USB-C rechargeable battery. Simply lift the light tube off its magnetic base and plug it in. A single charge lasts up to 60 days in motion mode."
            },
            {
              question: "What is your return policy?",
              answer: "We offer a 30-day money-back guarantee. If you are not completely in love with your cozy lights, return them within 30 days for a full refund."
            },
            {
              question: "How does Buy 3 Get 1 Free work?",
              answer: "Simply select any 4 products across our shop. Your 4th item automatically becomes free at checkout, and your order qualifies for free US shipping."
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
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Get in Touch"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="image"
          details={[
            {
              label: "Support",
              value: "support@nightnest.com",
              href: "mailto:support@nightnest.com"
            },
            {
              label: "Call Us",
              value: "+1 (800) 482-9381",
              href: "tel:+18004829381"
            },
            {
              label: "US Shipping",
              value: "Free US shipping on all orders"
            },
            {
              label: "Guarantee",
              value: "30-day money-back guarantee"
            }
          ]}
          nameLabel="Your Name"
          emailLabel="Your Email"
          messageLabel="How can we help?"
          submitText="Send Message"
          successText="Thank you. Our nest team will reply within 24 hours."
          sendingText="Sending..."
          errorText="Could not send. Please try again."
        />
      </div>
    </>
  );
}
