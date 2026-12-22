import HeroWordmarkProduct from "@/components/sections/hero/HeroWordmarkProduct";
import ProductColorPicker from "@/components/sections/product/ProductColorPicker";
import TextureCloseUp from "@/components/sections/texture/TextureCloseUp";
import ValentineGifting from "@/components/sections/gifting/ValentineGifting";
import AboutTiltedReels from "@/components/sections/about/AboutTiltedReels";
import FaqCircleRows from "@/components/sections/faq/FaqCircleRows";
import ContactPanelForm from "@/components/sections/contact/ContactPanelForm";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkRise from "@/components/loaders/LoaderWordmarkRise";
import ArtisanalBlanket from "@/components/models/ArtisanalBlanket";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <ModelStage
        model={<ArtisanalBlanket color="#CDAE8A" />}
        finishes={{
          "Soft performance microfiber material": {
            color: "#CDAE8A",
            metalness: 0.0,
            roughness: 1.0,
          },
        }}
        scale={1.1}
      />

      <LoaderWordmarkRise
        brand="Get Wrapped"
        introDelay={1.6}
      />

      <div id="hero" data-webild-section="HeroWordmarkProduct" data-webild-section-id="HeroWordmarkProduct-1" data-section="hero">
        <HeroWordmarkProduct
          media="model"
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
          model={[
            {
              at: 0,
              rz: -18,
              ry: -30,
              rx: 8,
              scale: 1,
              sm: {
                scale: 0.85,
              },
            },
            {
              at: 0.6,
              free: 1,
              rz: -6,
              ry: 60,
              rx: 4,
              scale: 0.75,
              sm: {
                free: 0,
                scale: 0.85,
              },
            },
          ]}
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
          description="Engineered with 100% polyester premium microfiber and signature rounded cloud bubbles. Each bubble catches warmth in soft shadowed valleys while remaining light, fluffy, and pill-free."
          imageSrc="https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-texture-hand.png"
          imageAlt="Hand feeling the plush Cloud Bubble texture of Get Wrapped blanket"
        />
      </div>

      <div id="gift" data-webild-section="ValentineGifting" data-webild-section-id="ValentineGifting-1" data-section="gift">
        <ValentineGifting
          title="The Ultimate Valentine's Gift"
          accent="Wrapped in Softness."
          description="Give the gift of cozy warmth with our Cloud Bubble Plush Throw in romantic Blush or any of our six signature shades. Order by January 20 for delivery by February 14."
          imageSrc="https://img.b2bpic.net/free-photo/close-up-beautiful-couple-kissing-bed_23-2148406082.jpg"
          imageAlt="Get Wrapped Blush Cloud Bubble Plush Blanket as Valentine's gift"
        />
      </div>

      <div id="about" data-webild-section="AboutTiltedReels" data-webild-section-id="AboutTiltedReels-1" data-section="about">
        <AboutTiltedReels
          media="model"
          title="Our Story"
          accent="Started in Wisconsin."
          statement="Two friends from a small town in Wisconsin who love giving gifts started Get Wrapped."
          description="We created the Cloud Bubble Plush Throw to bring warmth and happiness to every moment. 100% polyester premium microfiber designed to wrap you and your loved ones in cloud-like comfort."
          reels={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/stack-cozy-knitted-sweaters-wooden-background_169016-51567.jpg",
              imageAlt: "Stack of cozy knitted sweaters on wooden background",
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/hand-holding-cookie-book-near-hot-drink-plaid_23-2147887697.jpg",
              imageAlt: "Hand holding cookie on book near hot drink in plaid",
            },
            {
              imageSrc: "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-camel-chair.png?_wi=2",
              imageAlt: "Camel Cloud Bubble throw on chair",
            },
          ]}
          primaryButton={{
            text: "Shop Collection",
            href: "#product",
          }}
          model={{
            rz: 6,
            ry: 160,
            scale: 0.72,
            y: -0.35,
            sm: {
              y: 0,
              scale: 0.85,
            },
          }}
          productImageAlt="Cloud Bubble Plush Throw"
        />
      </div>

      <div id="faq" data-webild-section="FaqCircleRows" data-webild-section-id="FaqCircleRows-1" data-section="faq">
        <FaqCircleRows
          media="image"
          title="Common Questions"
          accent="Everything to know."
          model={{
            rz: 10,
            ry: 700,
            rx: -6,
            scale: 0.56,
            sm: {
              scale: 0.62,
            },
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactPanelForm" data-webild-section-id="ContactPanelForm-1" data-section="contact">
        <ContactPanelForm
          media="image"
          title="Join the Waitlist"
          accent="Doors open December 29 - get first dibs."
          fields={[
            {
              name: "name",
              label: "Full Name",
              placeholder: "Enter your full name",
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "hello@wrapped.com",
            },
            {
              name: "message",
              label: "Message or Color Preference",
              type: "textarea",
              placeholder: "Let us know your favorite color or question",
            },
          ]}
          button={{
            text: "Get First Dibs",
            href: "#",
          }}
          model={{
            rz: -6,
            ry: 760,
            scale: 0.9,
            sm: {
              scale: 0.85,
            },
          }}
          successText="You're on the waitlist! We'll notify you on Dec 29."
          sendingText="Reserving your spot..."
          errorText="Could not join waitlist, please try again"
        />
      </div>
    </>
  );
}
