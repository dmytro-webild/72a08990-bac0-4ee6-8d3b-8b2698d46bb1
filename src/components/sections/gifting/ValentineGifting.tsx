import { motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Heart, Calendar, Gift, Truck } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import MoreTwoTone from "@/components/kit/MoreTwoTone";
import MoreArrowPill from "@/components/kit/MoreArrowPill";
import Media from "@/components/kit/Media";
import { isLaunched, getShopifyCartUrl } from "@/utils/isLaunched";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ValentineGiftingProps = {
  title?: string;
  accent?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export default function ValentineGifting({
  title = "The Ultimate Valentine's Gift",
  accent = "Wrapped in Softness.",
  description = "Give the gift of cozy, cloud-like warmth with our Cloud Bubble Plush Throw in romantic Blush or any signature shade. Order by January 20 for the best chance of delivery by February 14.",
  imageSrc = "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-blush-valentine-v2.png",
  imageAlt = "Get Wrapped Blush Cloud Bubble Plush Blanket as Valentine's gift",
  className,
}: ValentineGiftingProps) {
  const kit = useKitMotion();
  const launched = isLaunched();
  const blushCartUrl = getShopifyCartUrl("blush", 1);

  return (
    <section id="gift" aria-label="Valentine's Gifting" className={cn("relative py-[var(--section-space)] text-foreground bg-background border-t border-border/30", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: kit.slow, ease: kit.ease }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-xs font-semibold text-accent w-fit">
              <Heart className="size-3.5 fill-accent text-accent" />
              <span>Valentine's Gifting Guide</span>
            </div>

            <MoreTwoTone title={title} accent={accent} className="max-w-[14em]" />

            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              {description}
            </p>

            <div className="flex flex-col gap-3 py-2">
              <div className="flex items-start gap-3 p-3.5 rounded-[var(--radius-card)] bg-card border border-border/40">
                <Calendar className="size-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Order Deadline: January 20</h4>
                  <p className="text-xs text-muted-foreground">Order by Jan 20 for delivery by Valentine's Day (Feb 14).</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-[var(--radius-card)] bg-card border border-border/40">
                <Gift className="size-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground">
                    {launched ? "Now open · Buy 2, shipping's on us (US)" : "Doors open December 29 · Join the waitlist for first dibs"}
                  </h4>
                  <p className="text-xs text-muted-foreground">Get first dibs on Blush, Ivory, Oat, Camel, Grey, and Coral.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-[var(--radius-card)] bg-card border border-border/40">
                <Truck className="size-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Free US Shipping on 2 or more ($70+)</h4>
                  <p className="text-xs text-muted-foreground">Match with your favorite person and get free US shipping.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MoreArrowPill text="Shop Blush Throw — $44.99" href={launched ? blushCartUrl : "#product"} />
              <MoreArrowPill text={launched ? "Buy Blush now" : "Get First Dibs"} href={launched ? blushCartUrl : "#contact"} tone="light" />
            </div>
          </motion.div>

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: kit.slow, ease: kit.ease, delay: 0.15 }}
            className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-[var(--radius-card)] bg-card shadow-2xl border border-border/40"
          >
            <Media
              src={imageSrc}
              alt={imageAlt}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute top-4 right-4 bg-background/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-border/50 text-xs font-semibold text-foreground">
              Blush Edition
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
