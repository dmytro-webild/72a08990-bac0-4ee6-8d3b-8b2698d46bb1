import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import MoreProductPhoto from "@/components/kit/MoreProductPhoto";
import MoreTwoTone from "@/components/kit/MoreTwoTone";
import MoreArrowPill from "@/components/kit/MoreArrowPill";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Reel = { imageSrc: string; imageAlt?: string };
type Button = { text: string; href: string };

type AboutTiltedReelsProps = {
  title?: string;
  accent?: string;
  statement?: string;
  description?: string;
  reels?: Reel[];
  primaryButton?: Button;
  reviews?: Button;
  model?: ModelChapter;
  media?: "model" | "image";
  productImageSrc?: string;
  productImageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const SLOTS = [
  { rest: -8, speed: 0, place: "left-[-4%] top-[22%] z-0 w-[54%] aspect-[5/7] lg:left-[-6%] lg:top-[12%] lg:w-[56%]", strength: 0.12 },
  { rest: 4, speed: 1, place: "left-[8%] top-[46%] z-10 w-[64%] aspect-[3/5] lg:left-[18%] lg:top-[27%] lg:w-[51%]", strength: 0.2 },
  { rest: -3, speed: 0, place: "left-[24%] top-0 z-20 w-[74%] aspect-[2/3] lg:left-[41%] lg:top-0 lg:w-[55%]", strength: 0.12 },
];

const Star = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="size-[1.1em]" fill="currentColor">
    <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" />
  </svg>
);

const AboutTiltedReels = ({
  title = "You deserve the best. You deserve more:",
  accent = "Iced Matcha Latte.",
  statement = "We make good nutrition simple and easy to enjoy, so you feel better, train better and like every sip of the day.",
  description = "Loved by thousands of regulars, every serving is made with real ceremonial matcha, clean whey protein and nothing you cannot pronounce. Creamy, cold and properly filling.",
  reels = [
    { imageSrc: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=800", imageAlt: "Smiling woman" },
    { imageSrc: "https://images.pexels.com/photos/1267697/pexels-photo-1267697.jpeg?auto=compress&cs=tinysrgb&w=800", imageAlt: "Friends outdoors" },
    { imageSrc: "https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg?auto=compress&cs=tinysrgb&w=800", imageAlt: "Friends sharing a meal" },
  ],
  primaryButton = { text: "Buy now", href: "#" },
  reviews = { text: "3,158 reviews", href: "#reviews" },
  model,
  media = "model",
  productImageSrc = "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&w=1200",
  productImageAlt = "A glass object on a plain table",
  ariaLabel,
  className,
}: AboutTiltedReelsProps) => {
  const clusterRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const { scrollYProgress } = useScroll({ target: clusterRef, offset: ["start end", "end start"] });
  const slow = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);
  const fast = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const drift: MotionValue<string>[] = [slow, fast];
  const shown = reels.slice(0, SLOTS.length);
  const offset = SLOTS.length - shown.length;
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: kit.slow, ease: kit.ease, delay },
  });

  return (
    <section aria-label={ariaLabel ?? `${title} ${accent}`} {...modelChapter(media === "model" ? model : undefined)} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <MoreTwoTone title={title} accent={accent} className="mx-auto max-w-[11em] justify-center text-center" />

        <div className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)_minmax(0,0.95fr)] lg:items-center lg:gap-[var(--gap)]">
          <div data-model-anchor={media === "model" ? "" : undefined} aria-hidden={media === "model" || undefined} className="pointer-events-none mx-auto h-[30svh] w-[80%] lg:order-2 lg:h-[min(80svh,48rem)] lg:w-full">
            {media === "image" && <MoreProductPhoto imageSrc={productImageSrc} imageAlt={productImageAlt} />}
          </div>

          <div ref={clusterRef} className="relative order-3 aspect-[350/760] w-full lg:order-1 lg:aspect-[785/1100]">
            {shown.map((reel, index) => {
              const slot = SLOTS[index + offset];
              const sign = slot.rest < 0 ? -1 : 1;
              return (
                <motion.div key={index} style={{ y: reduce ? 0 : drift[slot.speed] }} className={cn("absolute will-change-transform", slot.place)}>
                  <motion.div
                    initial={reduce ? false : "hidden"}
                    whileInView="shown"
                    viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                    variants={{
                      hidden: { rotate: slot.rest + sign * 8, y: 40 },
                      shown: { rotate: slot.rest, y: 0, transition: { duration: kit.slow, ease: kit.ease, delay: index * 0.08 } },
                    }}
                    style={{ rotate: slot.rest }}
                    className="h-full w-full rounded-[var(--radius-image)] bg-secondary p-[clamp(0.6rem,1vw,0.9rem)]"
                  >
                    <motion.div
                      variants={{
                        hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                        shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: kit.slow, ease: kit.ease, delay: 0.1 + index * 0.08 } },
                      }}
                      className="h-full w-full overflow-hidden rounded-[calc(var(--radius-image)-0.25rem)]"
                    >
                      <ImageScrollParallax imageSrc={reel.imageSrc} imageAlt={reel.imageAlt ?? ""} strength={slot.strength} className="aspect-auto h-full rounded-none" />
                    </motion.div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          <div className="order-2 flex flex-col gap-[clamp(1rem,1.6vw,1.25rem)] lg:order-3">
            {statement && (
              <motion.p {...rise(0.1)} className="text-balance text-[length:var(--text-body-lg)] font-medium leading-[0.95] tracking-[-0.03em] [font-family:var(--font-heading)]">
                {statement}
              </motion.p>
            )}
            {description && (
              <motion.p {...rise(0.18)} className="text-balance text-[length:var(--text-body)] leading-[1.15] text-foreground">
                {description}
              </motion.p>
            )}
            {(primaryButton || reviews) && (
              <motion.div {...rise(0.26)} className="flex flex-wrap items-center gap-x-[clamp(1.25rem,2.2vw,1.9rem)] gap-y-4 pt-[clamp(0.75rem,1.4vw,1.25rem)]">
                {primaryButton && <MoreArrowPill text={primaryButton.text} href={primaryButton.href} />}
                {reviews && (
                  <div className="flex flex-wrap items-center gap-x-[0.6rem] gap-y-1">
                    <div aria-hidden="true" className="flex gap-[2px] text-[length:var(--text-small)] text-foreground">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star key={star} />
                      ))}
                    </div>
                    <a href={reviews.href} className="whitespace-nowrap text-[length:var(--text-small)] leading-none underline underline-offset-4">
                      {reviews.text}
                    </a>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTiltedReels;
