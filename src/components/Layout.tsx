import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavbarPillLinks from "@/components/navbars/NavbarPillLinks";
import FooterPanelWordmark from "@/components/sections/footer/FooterPanelWordmark";

export default function Layout() {
  const { pathname, hash } = useLocation();
  const isHome = pathname === "/";
  const homePrefix = isHome ? "" : "/";

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const targetId = hash.slice(1);
    let cancelled = false;
    let attempts = 0;

    const scrollToTarget = () => {
      if (cancelled) return;
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (attempts < 20) {
        attempts += 1;
        window.setTimeout(scrollToTarget, 60);
      }
    };

    scrollToTarget();
    return () => {
      cancelled = true;
    };
  }, [pathname, hash]);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grain">
      <header data-webild-section="Header">
        <NavbarPillLinks
          brand="Get Wrapped"
          navItems={[
            {
              name: "Collection",
              href: `${homePrefix}#product`
            },
            {
              name: "Texture",
              href: `${homePrefix}#texture`
            },
            {
              name: "Valentine's",
              href: `${homePrefix}#gift`
            },
            {
              name: "Our Story",
              href: `${homePrefix}#about`
            },
            {
              name: "FAQ",
              href: `${homePrefix}#faq`
            }
          ]}
          primaryButton={{
            text: "Shop Throw",
            href: `${homePrefix}#product`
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
            href: `${homePrefix}#product`
          }}
          brand="Get Wrapped"
          brandAccent="Cloud Bubble Throw"
          wordmark="Get Wrapped"
          links={[
            {
              text: "Cloud Collection",
              href: `${homePrefix}#product`
            },
            {
              text: "Texture Close-Up",
              href: `${homePrefix}#texture`
            },
            {
              text: "Valentine's Gifting",
              href: `${homePrefix}#gift`
            },
            {
              text: "Our Story",
              href: `${homePrefix}#about`
            },
            {
              text: "FAQ",
              href: `${homePrefix}#faq`
            },
            {
              text: "Join Waitlist",
              href: `${homePrefix}#contact`
            },
            {
              text: "Shipping Policy",
              href: "/shipping-policy"
            },
            {
              text: "Refund Policy",
              href: "/refund-policy"
            },
            {
              text: "Privacy Policy",
              href: "/privacy-policy"
            },
            {
              text: "Terms of Service",
              href: "/terms-of-service"
            },
            {
              text: "Contact",
              href: "/contact"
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
            href: isHome
              ? "#hero"
              : pathname === "/refund-policy"
                ? "#refund-policy-top"
                : pathname === "/privacy-policy"
                  ? "#privacy-policy-top"
                  : pathname === "/terms-of-service"
                    ? "#terms-of-service-top"
                    : pathname === "/contact"
                      ? "#contact-top"
                      : "#shipping-policy-top"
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
