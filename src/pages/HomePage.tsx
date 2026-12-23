import HeroWordmarkProduct from "@/components/sections/hero/HeroWordmarkProduct";
import ProductColorPicker from "@/components/sections/product/ProductColorPicker";
import TextureCloseUp from "@/components/sections/texture/TextureCloseUp";
import ValentineGifting from "@/components/sections/gifting/ValentineGifting";
import AboutTiltedReels from "@/components/sections/about/AboutTiltedReels";
import FaqCircleRows from "@/components/sections/faq/FaqCircleRows";
import ContactPanelForm from "@/components/sections/contact/ContactPanelForm";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderWordmarkRise from "@/components/loaders/LoaderWordmarkRise";
import MobileStickyBar from "@/components/ui/MobileStickyBar";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <LoaderWordmarkRise
        brand="Get Wrapped"
        introDelay={1.6}
      />

      <div id="hero" data-webild-section="HeroWordmarkProduct" data-webild-section-id="HeroWordmarkProduct-1" data-section="hero">
        <HeroWordmarkProduct
          brand="Get Wrapped"
          title="PURE LUXURY COMFORT"
          description="100% polyester premium microfiber throw with signature puffy cloud bubbles. 150 x 200 cm of pure durable softness."
          primaryButton={{
            text: "Shop Collection",
            href: "#product",
          }}
          items={[
            {
              value: "100",
              unit: "%",
              title: "premium microfiber",
            },
            {
              value: "150 × 200",
              unit: "cm",
              title: "big enough to share",
            },
            {
              value: "100",
              unit: "%",
              title: "durable softness",
            },
          ]}
          introDelay={1.6}
          marquee="PURE CLOUD SOFTNESS"
          videoSrc="https://cdn.shopify.com/videos/c/vp/aa607935e4544e05995e07dce216aef5/aa607935e4544e05995e07dce216aef5.HD-720p-1.6Mbps-105487178.mp4"
          videoPoster="https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-texture-hand.png"
        />
      </div>

      <div id="product" data-webild-section="ProductColorPicker" data-webild-section-id="ProductColorPicker-1" data-section="product">
        <ProductColorPicker
          title="Cloud Bubble Plush Throw"
          accent="Six Signature Shades."
          subtitle="100% polyester premium microfiber designed with signature puffy cloud bubbles. $44.99 per throw."
          price="$44.99"
        />
      </div>

      <div id="texture" data-webild-section="TextureCloseUp" data-webild-section-id="TextureCloseUp-1" data-section="texture">
        <TextureCloseUp
          title="Tactile Cloud Softness"
          accent="Feel the Difference."
          description="Engineered with 100% polyester premium microfiber and signature rounded cloud bubbles. Each bubble catches warmth in soft shadowed valleys while remaining light, fluffy, and soft."
          imageSrc="https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-texture-hand.png"
          imageAlt="Hand feeling the plush Cloud Bubble texture of Get Wrapped blanket"
        />
      </div>

      <div id="gift" data-webild-section="ValentineGifting" data-webild-section-id="ValentineGifting-1" data-section="gift">
        <ValentineGifting
          title="The Ultimate Valentine's Gift"
          accent="Wrapped in Softness."
          description="Give the gift of cozy warmth with our Cloud Bubble Plush Throw in romantic Blush or any of our six signature shades. Order by January 20 for delivery by February 14."
          imageSrc="https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-blush-valentine-v2.png?_wi=2"
          imageAlt="Get Wrapped Blush Cloud Bubble Plush Blanket as Valentine's gift"
        />
      </div>

      <div id="about" data-webild-section="AboutTiltedReels" data-webild-section-id="AboutTiltedReels-1" data-section="about">
        <AboutTiltedReels
          media="image"
          title="Our Story"
          accent="Started in Wisconsin."
          statement="Three friends from a small town in Wisconsin who love giving gifts started Get Wrapped."
          description="We created the Cloud Bubble Plush Throw to bring warmth and happiness to every moment. 100% polyester premium microfiber designed to wrap you and your loved ones in cloud-like comfort."
          reels={[
            {
              imageSrc: "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-all-colors-stack-v2.png?_wi=3",
              imageAlt: "All six colors of Get Wrapped Cloud Bubble Plush Throw stacked",
            },
            {
              imageSrc: "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-oat-bed.png?_wi=3",
              imageAlt: "Get Wrapped Cloud Bubble Plush Throw in Oat on a bed",
            },
            {
              imageSrc: "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-camel-chair.png?_wi=3",
              imageAlt: "Camel Cloud Bubble throw on chair",
            },
          ]}
          primaryButton={{
            text: "Shop Collection",
            href: "#product",
          }}
          productImageSrc="https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-camel-chair.png"
          productImageAlt="Cloud Bubble Plush Throw"
        />
      </div>

      <div id="faq" data-webild-section="FaqCircleRows" data-webild-section-id="FaqCircleRows-1" data-section="faq">
        <FaqCircleRows
          media="image"
          title="Common Questions"
          accent="Everything to know."
        />
      </div>

      <div id="contact" data-webild-section="ContactPanelForm" data-webild-section-id="ContactPanelForm-1" data-section="contact">
        <ContactPanelForm
          media="image"
          title="Join the Waitlist"
          accent="Doors open December 29 · Join the waitlist for first dibs"
          fields={[
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "you@email.com",
              required: true,
            },
            {
              name: "name",
              label: "Name (optional)",
              placeholder: "Enter your full name",
            },
            {
              name: "message",
              label: "Message or Color Preference",
              type: "textarea",
              placeholder: "Let us know your favorite color or question",
              defaultValue: "Color: Camel",
            },
          ]}
          button={{
            text: "Get First Dibs",
            href: "#",
          }}
          successText="You're on the list! We'll email you when doors open December 29."
          sendingText="Reserving your spot..."
          errorText="Could not join waitlist, please check your information and try again"
        />
      </div>

      <MobileStickyBar />
    </>
  );
}
