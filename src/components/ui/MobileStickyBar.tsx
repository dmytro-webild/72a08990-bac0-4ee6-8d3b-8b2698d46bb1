import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { isLaunched, getShopifyCartUrl } from "@/utils/isLaunched";

export default function MobileStickyBar() {
  const [show, setShow] = useState(false);
  const [selectedColorId, setSelectedColorId] = useState("camel");
  const launched = isLaunched();

  useEffect(() => {
    const handleColorChange = (e: Event) => {
      const customEv = e as CustomEvent<string>;
      if (customEv.detail) {
        setSelectedColorId(customEv.detail);
      }
    };
    window.addEventListener("wrapped:colorSelect", handleColorChange);
    return () => window.removeEventListener("wrapped:colorSelect", handleColorChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById("hero") || document.querySelector('[data-section="hero"]');
      const contactEl = document.getElementById("contact") || document.querySelector('[data-section="contact"]');

      const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom : 300;
      const pastHero = heroEl ? heroBottom <= 0 : window.scrollY > 300;

      let contactInView = false;
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        contactInView = rect.top < window.innerHeight && rect.bottom > 0;
      }

      setShow(pastHero && !contactInView);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!show) return null;

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border/40 p-3 shadow-2xl transition-all duration-300"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <div className="mx-auto flex items-center justify-between gap-3 px-1">
        <div className="flex flex-col">
          <span className="text-xs font-bold text-foreground">Cloud Bubble Plush Throw</span>
          <span className="text-[11px] text-muted-foreground">
            {launched ? "$44.99 · Buy 2, shipping's on us" : "$44.99 · Doors open Dec 29"}
          </span>
        </div>
        <a
          href={launched ? getShopifyCartUrl(selectedColorId, 1) : "#contact"}
          className="btn-primary shrink-0 rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background shadow-md transition-transform active:scale-95 flex items-center gap-1.5"
        >
          <span>{launched ? "Buy now" : "Join the waitlist"}</span>
          <ArrowRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
