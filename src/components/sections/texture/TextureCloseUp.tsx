import { motion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import MoreTwoTone from "@/components/kit/MoreTwoTone";
import MoreArrowPill from "@/components/kit/MoreArrowPill";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TextureCloseUpProps = {
  title?: string;
  accent?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export default function TextureCloseUp({
  title = "Tactile Cloud Softness",
  accent = "Feel the Difference.",
  description = "Engineered with 100% polyester premium microfiber and signature rounded cloud bubbles. Each bubble catches warmth in soft shadowed valleys while remaining light, fluffy, and pill-free.",
  imageSrc = "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-texture-hand.png",
  imageAlt = "Hand feeling the plush Cloud Bubble texture of Get Wrapped blanket",
  className,
}: TextureCloseUpProps) {
  const kit = useKitMotion();

  return (
    <section id="texture" aria-label="Texture close-up" className={cn("relative py-[var(--section-space)] text-foreground bg-card/20 border-y border-border/30", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Close-Up Texture Image Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: kit.slow, ease: kit.ease }}
            className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-[var(--radius-card)] bg-card shadow-2xl border border-border/40"
          >
            <Media
              src={imageSrc}
              alt={imageAlt}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm font-medium backdrop-blur-md bg-black/50 p-3.5 rounded-xl border border-white/10">
              Texture detail: Puffy rounded bubbles & 100% microfiber plush
            </div>
          </motion.div>

          {/* Close-Up Feature Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: kit.slow, ease: kit.ease, delay: 0.15 }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <MoreTwoTone title={title} accent={accent} className="max-w-[12em]" />

            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              {description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-[var(--radius-card)] bg-card border border-border/40 flex flex-col gap-1">
                <span className="text-sm font-semibold text-foreground">Rounded Cloud Bubbles</span>
                <span className="text-xs text-muted-foreground">Puffy 3D pillow weave for unmatched tactile plushness.</span>
              </div>
              <div className="p-4 rounded-[var(--radius-card)] bg-card border border-border/40 flex flex-col gap-1">
                <span className="text-sm font-semibold text-foreground">100% Premium Microfiber</span>
                <span className="text-xs text-muted-foreground">100% polyester microfiber crafted for 100% durable softness.</span>
              </div>
              <div className="p-4 rounded-[var(--radius-card)] bg-card border border-border/40 flex flex-col gap-1">
                <span className="text-sm font-semibold text-foreground">150 x 200 cm Dimension</span>
                <span className="text-xs text-muted-foreground">59 x 79 in dimensions—perfect for sharing or solo cocooning.</span>
              </div>
              <div className="p-4 rounded-[var(--radius-card)] bg-card border border-border/40 flex flex-col gap-1">
                <span className="text-sm font-semibold text-foreground">Effortless Care</span>
                <span className="text-xs text-muted-foreground">Machine wash cold gentle, tumble dry low, shake to fluff.</span>
              </div>
            </div>

            <div className="pt-2">
              <MoreArrowPill text="Explore Colors — $44.99" href="#product" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
