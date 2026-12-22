import { Outlet } from "react-router-dom";
import NavbarPillLinks from "@/components/navbars/NavbarPillLinks";
import FooterPanelWordmark from "@/components/sections/footer/FooterPanelWordmark";
import { isLaunched } from "@/utils/isLaunched";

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
              text: isLaunched() ? "Stay in the loop" : "Join Waitlist",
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
