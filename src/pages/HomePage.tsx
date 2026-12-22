import HeroWordmarkProduct from "@/components/sections/hero/HeroWordmarkProduct";
import AboutTiltedReels from "@/components/sections/about/AboutTiltedReels";
import ProductCompareTable from "@/components/sections/product/ProductCompareTable";
import TestimonialPhotoRail from "@/components/sections/testimonial/TestimonialPhotoRail";
import GalleryTiltedFrames from "@/components/sections/gallery/GalleryTiltedFrames";
import FaqCircleRows from "@/components/sections/faq/FaqCircleRows";
import ContactPanelForm from "@/components/sections/contact/ContactPanelForm";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkRise from "@/components/loaders/LoaderWordmarkRise";
import ArtisanalBlanket from "@/components/models/ArtisanalBlanket";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        model={<ArtisanalBlanket color="#dccaad" />}
        finishes={{
          "Soft performance microfiber material": {
            color: "#dccaad",
            metalness: 0.02,
            roughness: 0.82
          }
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
          description="Discover our collection of premium, artisanal blankets designed to redefine your relaxation experience."
          primaryButton={{
            text: "Shop Blankets",
            href: "https://getwrapped-store.myshopify.com"
          }}
          items={[
            {
              value: "100",
              unit: "%",
              title: "premium microfiber"
            },
            {
              value: "450",
              unit: "gsm",
              title: "warm weave"
            },
            {
              value: "100",
              unit: "%",
              title: "durable softness"
            }
          ]}
          introDelay={1.6}
          marquee="ARTISANAL COMFORT"
          model={[
            {
              at: 0,
              rz: -18,
              ry: -30,
              rx: 8,
              scale: 1,
              sm: {
                scale: 0.85
              }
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
                scale: 0.85
              }
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutTiltedReels" data-webild-section-id="AboutTiltedReels-1" data-section="about">
        <AboutTiltedReels
          media="model"
          title="Get Wrapped in Excellence"
          accent="Heritage Weaving."
          statement="We blend traditional weaving with contemporary luxury to craft the softest, most durable blankets."
          description="Every blanket combines 100% premium performance microfiber with high-density plush weaving to create ultra-soft, long-lasting comfort tailored for every season."
          reels={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-person-suffering-from-anxiety_23-2150859356.jpg",
              imageAlt: "Close up on person suffering from anxiety"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-young-woman-knitting-couch_23-2149310965.jpg",
              imageAlt: "Full shot young woman knitting on couch"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-female-model-couch-with-cup-coffee-blue-blanket-looking-camera-then-going-back-her-thoughts_633478-743.jpg",
              imageAlt: "Beautiful female model on a couch with a cup of coffee under a blue blanket looking at the camera and then going back to her thoughts"
            }
          ]}
          primaryButton={{
            text: "Shop Blankets",
            href: "#product"
          }}
          reviews={{
            text: "1,420 Reviews",
            href: "#testimonial"
          }}
          model={{
            rz: 6,
            ry: 160,
            scale: 0.72,
            y: -0.35,
            sm: {
              y: 0,
              scale: 0.85
            }
          }}
          productImageAlt="Artisanal luxury blanket folded on a minimal wooden surface"
        />
      </div>

      <div id="product" data-webild-section="ProductCompareTable" data-webild-section-id="ProductCompareTable-1" data-section="product">
        <ProductCompareTable
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/cup-hot-coffee-couch_181624-22168.jpg"
          productImageAlt="Cup of hot coffee on the couch"
          title="Designed for Moments"
          accent="Pure Artisan Quality"
          benefitsLabel="Features"
          name="Get Wrapped"
          otherLabel="Mass Blankets"
          items={[
            {
              title: "100% Premium Performance Microfiber",
              ours: true,
              other: false
            },
            {
              title: "Hand-Loomed Artisan Weave",
              ours: true,
              other: false
            },
            {
              title: "Hypoallergenic Softness",
              ours: true,
              other: false
            },
            {
              title: "Breathable Thermal Balance",
              ours: true,
              other: false
            },
            {
              title: "Reinforced Hand-Stitched Edges",
              ours: true,
              other: false
            },
            {
              title: "Wrinkle & Pill Resistant Weave",
              ours: true,
              other: false
            }
          ]}
          model={{
            ry: 20,
            rz: 0,
            scale: 0.5,
            sm: {
              scale: 0.78
            }
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoRail" data-webild-section-id="TestimonialPhotoRail-1" data-section="testimonial">
        <TestimonialPhotoRail
          media="image"
          title="Loved by thousands"
          label="Real customer reviews"
          imageSrc="https://img.b2bpic.net/free-photo/golden-twisted-fabric-with-shallow-depth-field_1217-2607.jpg"
          items={[
            {
              title: "Incredible texture",
              quote: "The texture is just incredible. My clients love these blankets in every room.",
              name: "James Carter",
              badge: "Verified"
            },
            {
              title: "Go-to travel blanket",
              quote: "My go-to blanket for all my trips now. Lightweight, exceptionally warm, and easy to pack.",
              name: "Megan Walsh",
              badge: "Verified"
            },
            {
              title: "Soft and durable",
              quote: "Extremely soft on my kids' skin and incredibly durable after multiple gentle washes.",
              name: "Caleb Turner",
              badge: "Verified"
            },
            {
              title: "Minimalist luxury",
              quote: "Beautiful minimalist design that fits perfectly in my home studio decor.",
              name: "Jessica Morales",
              badge: "Verified"
            },
            {
              title: "Unparalleled quality",
              quote: "The artisanal craftsmanship here is truly unparalleled. Pure comfort every evening.",
              name: "Andre Murphy",
              badge: "Verified"
            }
          ]}
          model={{
            rx: 25,
            ry: 520,
            rz: 0,
            scale: 0.75,
            sm: {
              scale: 0.85
            }
          }}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryTiltedFrames" data-webild-section-id="GalleryTiltedFrames-1" data-section="gallery">
        <GalleryTiltedFrames
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/still-life-with-cozy-variety-yarn-knitting_169016-6298.jpg"
          productImageAlt="Still life with a cozy variety of yarn for knitting."
          title="Our Network"
          accent="Luxury spaces."
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/luxury-hotel-suite-with-modern-elegant-design-generative-ai_188544-32676.jpg",
              imageAlt: "Luxury hotel suite with modern elegant design generative AI",
              title: "Luxe Living"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/white-wool-sweater_1122-407.jpg",
              imageAlt: "close up of white woven fabric",
              title: "Urban Retreat"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/decoration-livingroom-interior_74190-1624.jpg",
              imageAlt: "Decoration in livingroom interior",
              title: "Modern Haven"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/lit-candle-sits-chair-dark-room-with-blanket-it_188544-26981.jpg",
              imageAlt: "cozy armchair with a blanket",
              title: "Cozy Collective"
            }
          ]}
          model={{
            rz: 8,
            ry: 410,
            scale: 0.72,
            y: -0.4,
            sm: {
              y: 0,
              scale: 0.85
            }
          }}
        />
      </div>

      <div id="faq" data-webild-section="FaqCircleRows" data-webild-section-id="FaqCircleRows-1" data-section="faq">
        <FaqCircleRows
          media="image"
          title="Common Questions"
          accent="Everything to know."
          items={[
            {
              title: "What materials do you use?",
              description: "We use 100% premium performance microfiber—an ultra-soft, high-density polyester weave engineered for luxurious plush comfort and long-lasting durability."
            },
            {
              title: "Are the blankets machine washable?",
              description: "Yes. Machine wash on a gentle cold cycle with mild detergent and tumble dry on low heat for easy care and lasting softness."
            },
            {
              title: "Where are your blankets woven?",
              description: "Each piece is woven by master artisans using traditional loom techniques and contemporary finishing for long-lasting tactile warmth."
            },
            {
              title: "What sizes do you offer?",
              description: "Our collections feature standard throw sizes and expansive king bed dimensions tailored for effortless layering in any living space."
            },
            {
              title: "How do I care for performance microfiber?",
              description: "Wash on a cold gentle cycle and tumble dry on low. Premium performance microfiber is shrink-resistant, wrinkle-free, and retains its softness wash after wash."
            },
            {
              title: "What is your shipping policy?",
              description: "We offer quick tracked shipping on all domestic orders and accept returns within 30 days of delivery in original condition."
            }
          ]}
          model={{
            rz: 10,
            ry: 700,
            rx: -6,
            scale: 0.56,
            sm: {
              scale: 0.62
            }
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactPanelForm" data-webild-section-id="ContactPanelForm-1" data-section="contact">
        <ContactPanelForm
          media="image"
          title="Join the Waitlist"
          accent="Be first for new drops."
          fields={[
            {
              name: "name",
              label: "Full Name",
              placeholder: "Enter your full name"
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "hello@wrapped.com"
            },
            {
              name: "message",
              label: "Message",
              type: "textarea",
              placeholder: "Inquire about custom weaves or orders"
            }
          ]}
          button={{
            text: "Send Inquiry",
            href: "#"
          }}
          model={{
            rz: -6,
            ry: 760,
            scale: 0.9,
            sm: {
              scale: 0.85
            }
          }}
          successText="Message sent successfully"
          sendingText="Sending inquiry..."
          errorText="Could not send, try again"
        />
      </div>
    </>
  );
}
