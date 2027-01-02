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
              name: "Texture",
              href: "#texture"
            },
            {
              name: "Valentine's",
              href: "#gift"
            },
            {
              name: "Our Story",
              href: "#about"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Shop Throw",
            href: "#product"
          }}
          socials={[
            {
              platform: "instagram",
              href: "https://www.instagram.com/getwrappedstore"
            },
            {
              platform: "tiktok",
              href: "https://www.tiktok.com/@get.wrapped"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPanelWordmark
          title="Cloud Softness Designed to Share"
          button={{
            text: "Shop Collection",
            href: "#product"
          }}
          brand="Get Wrapped"
          brandAccent="Cloud Bubble Throw"
          wordmark="Get Wrapped"
          links={[
            {
              text: "Cloud Collection",
              href: "#product"
            },
            {
              text: "Texture Close-Up",
              href: "#texture"
            },
            {
              text: "Valentine's Gifting",
              href: "#gift"
            },
            {
              text: "Our Story",
              href: "#about"
            },
            {
              text: "FAQ",
              href: "#faq"
            },
            {
              text: "Join Waitlist",
              href: "#contact"
            }
          ]}
          socials={[
            {
              label: "Instagram",
              href: "https://www.instagram.com/getwrappedstore",
              icon: "instagram"
            },
            {
              label: "TikTok",
              href: "https://www.tiktok.com/@get.wrapped",
              icon: "tiktok"
            }
          ]}
          copyright="© 2026 Get Wrapped. All rights reserved."
          address="Get Wrapped · 1835 E. Edgewood Dr., Suite 105 - 549, Appleton, WI 54913"
          credit={{
            text: "Back to top",
            href: "#hero"
          }}
          imageSrc="https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-all-colors-stack-v2.png?_wi=1"
          imageAlt="All six colors of Get Wrapped Cloud Bubble Plush Throw stacked"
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
