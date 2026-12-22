import { Outlet } from "react-router-dom";
import NavbarPillLinks from "@/components/navbars/NavbarPillLinks";
import FooterPanelWordmark from "@/components/sections/footer/FooterPanelWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grain">
      <header data-webild-section="Header">
        <NavbarPillLinks
          brand="Get Wrapped"
          navItems={[
            {
              name: "Collection",
              href: "#product"
            },
            {
              name: "Craftsmanship",
              href: "#about"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            }
          ]}
          primaryButton={{
            text: "Explore Collection",
            href: "#product"
          }}
          socials={[
            {
              platform: "instagram",
              href: "#"
            },
            {
              platform: "youtube",
              href: "#"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPanelWordmark
          title="Tactile Luxury, Crafted for Daily Comfort"
          button={{
            text: "Shop Collection",
            href: "https://getwrapped-store.myshopify.com"
          }}
          brand="Get Wrapped"
          brandAccent="Artisanal Blankets"
          wordmark="Get Wrapped"
          links={[
            {
              text: "All Blankets",
              href: "#product"
            },
            {
              text: "About Get Wrapped",
              href: "#about"
            },
            {
              text: "Customer Reviews",
              href: "#testimonial"
            },
            {
              text: "Contact Support",
              href: "#contact"
            }
          ]}
          socials={[
            {
              label: "Instagram",
              href: "#",
              icon: "instagram"
            },
            {
              label: "TikTok",
              href: "#",
              icon: "tiktok"
            },
            {
              label: "YouTube",
              href: "#",
              icon: "youtube"
            }
          ]}
          copyright="© 2026 Get Wrapped. All rights reserved."
          credit={{
            text: "Back to top",
            href: "#hero"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/young-beautiful-woman-posing-wrapping-up-grey-cloth_176420-1553.jpg"
          imageAlt="Signature artisanal blanket draped in a minimalist modern space"
          model={{
            at: 0,
            rz: 0,
            ry: 1080,
            rx: 6,
            scale: 0.66,
            y: 6,
            sm: {
              opacity: 0
            }
          }}
        />
      </footer>
    </div>
  );
}
