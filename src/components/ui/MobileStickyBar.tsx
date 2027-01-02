import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function MobileStickyBar() {
  const [show, setShow] = useState(false);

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
      <div className="mx-auto flex items-center justify-between gap-2 px-1 min-w-0">
        <div className="flex flex-col min-w-0">
          <span className="text-xs font-bold text-foreground truncate">Cloud Bubble Plush Throw</span>
          <span className="text-[11px] text-muted-foreground truncate">
            $44.99 · Opening soon
          </span>
        </div>
        <a
          href="#contact"
          className="shrink-0 whitespace-nowrap rounded-full bg-foreground px-4 py-2.5 text-xs font-semibold text-background shadow-md transition-transform active:scale-95 inline-flex items-center gap-1.5"
        >
          <span>Join the Waitlist</span>
          <ArrowRight className="size-3.5 shrink-0" />
        </a>
      </div>
    </div>
  );
}
