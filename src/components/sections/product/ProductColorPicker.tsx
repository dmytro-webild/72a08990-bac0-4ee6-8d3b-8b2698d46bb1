import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Check, ShieldCheck, Truck, RefreshCw, Sparkles } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import MoreTwoTone from "@/components/kit/MoreTwoTone";
import MoreArrowPill from "@/components/kit/MoreArrowPill";
import Media from "@/components/kit/Media";
import { CompactCountdown } from "@/components/ui/Countdown";
import { isLaunched, getShopifyCartUrl } from "@/utils/isLaunched";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ColorOption = {
  id: string;
  name: string;
  hex: string;
  borderHex?: string;
  imageSrc: string;
  imageAlt: string;
};

const COLORS: ColorOption[] = [
  {
    id: "camel",
    name: "Camel",
    hex: "#CDAE8A",
    imageSrc: "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-camel-chair.png?_wi=2",
    imageAlt: "Get Wrapped Cloud Bubble Plush Throw in Camel draped over a chair",
  },
  {
    id: "ivory",
    name: "Ivory",
    hex: "#F7F4EE",
    borderHex: "#DCD6CD",
    imageSrc: "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-ivory-sofa.png",
    imageAlt: "Get Wrapped Cloud Bubble Plush Throw in Ivory on a sofa",
  },
  {
    id: "blush",
    name: "Blush",
    hex: "#E8B4B8",
    imageSrc: "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-blush-valentine-v2.png?_wi=1",
    imageAlt: "Get Wrapped Cloud Bubble Plush Throw in Blush",
  },
  {
    id: "oat",
    name: "Oat",
    hex: "#D8C6B6",
    imageSrc: "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-oat-bed.png?_wi=2",
    imageAlt: "Get Wrapped Cloud Bubble Plush Throw in Oat on a bed",
  },
  {
    id: "grey",
    name: "Grey",
    hex: "#9A9A9A",
    imageSrc: "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-grey-bed.png",
    imageAlt: "Get Wrapped Cloud Bubble Plush Throw in Grey on a bed",
  },
  {
    id: "coral",
    name: "Coral",
    hex: "#E07A5F",
    imageSrc: "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-coral-sofa.png",
    imageAlt: "Get Wrapped Cloud Bubble Plush Throw in Coral on a sofa",
  },
];

type ProductColorPickerProps = {
  title?: string;
  accent?: string;
  subtitle?: string;
  price?: string;
  className?: string;
};

export default function ProductColorPicker({
  title = "Cloud Bubble Plush Throw",
  accent = "Six Signature Shades.",
  subtitle = "100% polyester premium microfiber designed with signature puffy cloud bubbles. $44.99 per throw.",
  price = "$44.99",
  className,
}: ProductColorPickerProps) {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(COLORS[0]);
  const kit = useKitMotion();
  const launched = isLaunched();

  const updateFormColor = (colorName: string) => {
    const textarea = document.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
    if (textarea) {
      textarea.value = `Color: ${colorName}`;
    }
  };

  return (
    <section id="product" aria-label="Product color picker" className={cn("relative py-[var(--section-space)] text-foreground bg-background", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center mb-12">
          <MoreTwoTone title={title} accent={accent} accentFirst className="justify-center text-center max-w-[16em]" />
          <p className="mt-3 max-w-[32em] text-[length:var(--text-body)] text-muted-foreground">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Main Product Display Image with Color Change Animation */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-[var(--radius-card)] bg-card border border-border/40 shadow-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedColor.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: kit.ease }}
                  className="h-full w-full"
                >
                  <Media
                    src={selectedColor.imageSrc}
                    alt={selectedColor.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-border/50 text-xs font-semibold uppercase tracking-wider text-foreground">
                Color: {selectedColor.name}
              </div>

              <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-md px-4 py-2 rounded-full border border-border/50 font-bold text-lg text-foreground shadow-lg">
                {price}
              </div>
            </div>

            {/* Stack Photo Thumbnail */}
            <div className="flex items-center justify-between p-3.5 rounded-[var(--radius-card)] bg-card border border-border/40">
              <div className="flex items-center gap-3">
                <img
                  src="https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-all-colors-stack-v2.png"
                  alt="All six colors of Get Wrapped Cloud Bubble Plush Throw stacked"
                  loading="lazy"
                  decoding="async"
                  className="size-12 rounded-lg object-cover border border-border/40"
                />
                <div>
                  <p className="text-xs font-semibold text-foreground">All 6 Signature Colors</p>
                  <p className="text-[11px] text-muted-foreground">Ivory, Blush, Oat, Camel, Grey, Coral</p>
                </div>
              </div>
              <span className="text-xs font-medium text-accent bg-accent/15 px-3 py-1 rounded-full border border-accent/30">150 x 200 cm</span>
            </div>
          </div>

          {/* Product Details & Interactive Swatch Picker */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border-b border-border/40 pb-5">
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="text-2xl sm:text-3xl font-semibold font-[family-name:var(--font-heading)]">{title}</h3>
                <span className="text-2xl font-bold text-foreground">{price}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Cloud Bubble Plush Throw · 100% polyester (premium microfiber) · 150 x 200 cm (59 x 79 in)
              </p>
            </div>

            {/* Swatch Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-semibold tracking-wide uppercase text-foreground">
                  Select Color: <span className="font-bold text-accent">{selectedColor.name}</span>
                </label>
              </div>

              <div className="grid grid-cols-6 gap-3">
                {COLORS.map((color) => {
                  const isSelected = selectedColor.id === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => {
                        setSelectedColor(color);
                        updateFormColor(color.name);
                        if (typeof window !== "undefined") {
                          window.dispatchEvent(new CustomEvent("wrapped:colorSelect", { detail: color.id }));
                        }
                      }}
                      aria-label={`Select ${color.name} color`}
                      className={cn(
                        "group relative flex flex-col items-center gap-1.5 p-1 rounded-xl transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isSelected ? "scale-105" : "hover:scale-102 opacity-80 hover:opacity-100"
                      )}
                    >
                      <div
                        className={cn(
                          "relative size-10 rounded-full transition-transform duration-200 shadow-md flex items-center justify-center border",
                          isSelected ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : ""
                        )}
                        style={{
                          backgroundColor: color.hex,
                          borderColor: color.borderHex || "rgba(0,0,0,0.15)",
                        }}
                      >
                        {isSelected && (
                          <Check className={cn("size-4", color.hex === "#F7F4EE" ? "text-slate-900" : "text-white")} />
                        )}
                      </div>
                      <span className="text-[11px] font-medium leading-none text-muted-foreground group-hover:text-foreground">
                        {color.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Key Facts */}
            <div className="flex flex-col gap-2.5 pt-2">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Sparkles className="size-4 text-accent shrink-0" />
                <span><strong className="text-foreground">100% Polyester</strong> (Premium Microfiber)</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Check className="size-4 text-accent shrink-0" />
                <span><strong className="text-foreground">150 x 200 cm (59 x 79 in)</strong> - Big enough to share</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Truck className="size-4 text-accent shrink-0" />
                <span><strong className="text-foreground">Free US Shipping</strong> on 2 or more ($70+)</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <RefreshCw className="size-4 text-accent shrink-0" />
                <span><strong className="text-foreground">30-Day Returns</strong> & Machine Washable</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <ShieldCheck className="size-4 text-accent shrink-0" />
                {launched ? (
                  <span><strong className="text-foreground">Now open</strong> · Buy 2, shipping's on us (US)</span>
                ) : (
                  <span><strong className="text-foreground">Doors open December 29</strong> · Join the waitlist for first dibs</span>
                )}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3 pt-4">
              {launched ? (
                <>
                  <MoreArrowPill
                    text={`Buy now — ${price}`}
                    href={getShopifyCartUrl(selectedColor.id, 1)}
                  />
                  <a
                    href={getShopifyCartUrl(selectedColor.id, 2)}
                    className="inline-flex h-[clamp(2.5rem,2.2rem+1vw,3rem)] items-center justify-center rounded-full border-2 border-foreground/80 px-6 font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold text-foreground hover:bg-foreground hover:text-background transition-colors w-fit"
                  >
                    Buy 2, shipping's on us
                  </a>
                </>
              ) : (
                <div className="flex flex-wrap items-center gap-4">
                  <MoreArrowPill
                    text={`Join the Waitlist — ${price} at launch`}
                    href="#contact"
                    onClick={() => updateFormColor(selectedColor.name)}
                  />
                </div>
              )}

              {/* Trust Row */}
              <p className="text-xs text-muted-foreground font-medium pt-1">
                30-day returns · Machine washable · Ships in 1–3 business days
              </p>

              {/* Compact Live Countdown */}
              <CompactCountdown />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
