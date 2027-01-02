import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useFitWidth } from "@/components/kit/useFitWidth";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import MoreArrowPill from "@/components/kit/MoreArrowPill";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

function FitLine({ text, className, children }: { text: string; className: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  useFitWidth(box, row, text);
  return (
    <div ref={box} aria-hidden="true" className={cn("mx-auto w-[85%] text-center lg:w-1/2", className)}>
      <div ref={row} className="inline-flex gap-x-[0.2em] whitespace-nowrap">
        {children}
      </div>
    </div>
  );
}

type Button = { text: string; href: string };
type Stat = { value: string; unit?: string; title: string };

type HeroWordmarkProductProps = {
  brand?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  items?: Stat[];
  marquee?: string;
  introDelay?: number;
  videoSrc?: string;
  videoPoster?: string;
  ariaLabel?: string;
  className?: string;
};

const BAND = "M-71 371.6C126.3 260 593.5 65.8 934.5 80.8c313 13.8 497 136 572 200";

const CurvedMarquee = ({ text }: { text: string }) => {
  const id = useId();
  const measureRef = useRef<SVGTextElement>(null);
  const reduce = useReducedMotion();
  const [unit, setUnit] = useState(0);
  const phrase = `${text.trim()} · `;

  useEffect(() => {
    const measure = () => setUnit(measureRef.current?.getComputedTextLength() ?? 0);
    measure();
    document.fonts?.ready.then(measure);
  }, [phrase]);

  const repeats = unit > 0 ? Math.ceil(2400 / unit) + 2 : 12;

  return (
    <div aria-hidden="true" className="pointer-events-none relative mt-[clamp(2.5rem,6vw,4rem)] -mb-px w-full">
      <svg viewBox="0 0 1440 442" fill="none" className="block w-full overflow-visible">
        <path d={`${BAND}V460H-71Z`} fill="var(--background)" />
        <path id={`${id}-band`} d={BAND} stroke="var(--tint-2)" strokeWidth="160" />
        <text ref={measureRef} className="invisible font-[family-name:var(--font-heading)] font-semibold uppercase tracking-[-0.02em]" fontSize={110}>
          {phrase}
        </text>
        <text className="fill-background font-[family-name:var(--font-heading)] font-semibold uppercase tracking-[-0.02em]" fontSize={110}>
          <textPath href={`#${id}-band`} dominantBaseline="central" startOffset="0">
            {phrase.repeat(repeats)}
            {!reduce && unit > 0 && <animate attributeName="startOffset" from="0" to={-unit} dur={`${(unit / 90).toFixed(2)}s`} repeatCount="indefinite" />}
          </textPath>
        </text>
      </svg>
    </div>
  );
};

const HeroWordmarkProduct = ({
  brand = "Get Wrapped",
  title = "CLOUD BUBBLE PLUSH THROW",
  description = "Cloud-soft bubble plush throw with signature puffy cloud bubbles. 150 x 200 cm of pure softness. Opening soon.",
  primaryButton = { text: "Shop Collection", href: "#product" },
  items = [
    { value: "6", unit: "", title: "signature shades" },
    { value: "150 × 200", unit: "cm", title: "big enough to share" },
    { value: "Cloud", unit: "", title: "soft bubble plush" },
  ],
  marquee = "GET WRAPPED IN SOFTNESS",
  introDelay = 0,
  videoSrc = "https://cdn.shopify.com/videos/c/vp/aa607935e4544e05995e07dce216aef5/aa607935e4544e05995e07dce216aef5.HD-720p-1.6Mbps-105487178.mp4",
  videoPoster = "https://cdn.shopify.com/s/files/1/0933/6727/1458/files/getwrapped-texture-hand.png",
  ariaLabel,
  className,
}: HeroWordmarkProductProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const [go, setGo] = useState(introDelay <= 0);
  const show = <T,>(value: T) => (go ? value : undefined);
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, (v) => (reduce ? 0 : Math.min(v, 2000) * 0.15));
  const letters = Array.from(brand);
  const brandBox = useRef<HTMLDivElement>(null);
  const brandRow = useRef<HTMLDivElement>(null);
  useFitWidth(brandBox, brandRow, brand);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [first = "", ...rest] = title.trim().split(/\s+/);
  const lines = [[first], rest].filter((line) => line.length && line[0]);
  let wordIndex = 0;

  useEffect(() => {
    if (go) return;
    const start = () => setGo(true);
    const fallback = window.setTimeout(start, (introDelay + 1.5) * 1000);
    window.addEventListener("kit:intro", start);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("kit:intro", start);
    };
  }, [go, introDelay]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.8;
    }
  }, []);

  return (
    <section
      id="hero"
      aria-label={ariaLabel ?? brand}
      className={cn(
        "relative flex min-h-svh flex-col justify-between overflow-hidden bg-background pt-[clamp(6.5rem,16vw,8.5rem)] text-foreground lg:min-h-[max(100svh,44rem)]",
        className,
      )}
    >
      {/* Full-screen Background Video & Fallback Poster Image */}
      <div className={cn("absolute inset-x-0 top-0 pointer-events-none overflow-hidden z-0", marquee ? "bottom-[2px]" : "bottom-0")}>
        <img
          src={videoPoster}
          alt="Close-up hand pressing Cloud Bubble plush texture fallback"
          className="absolute inset-0 size-full object-cover"
        />
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={videoPoster}
          onCanPlay={(e) => {
            e.currentTarget.playbackRate = 0.8;
          }}
          onLoadedMetadata={(e) => {
            e.currentTarget.playbackRate = 0.8;
          }}
          className="absolute inset-0 size-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>

      {/* Soft dark-to-transparent overlay (rgba(30,19,14,0.45) at bottom fading to 0.15 at top) */}
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-x-0 top-0 z-[1]", marquee ? "bottom-[2px]" : "bottom-0")}
        style={{
          background: "linear-gradient(to top, rgba(30,19,14,0.45) 0%, rgba(30,19,14,0.15) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-1 flex-col justify-between items-center w-full">
        <motion.div
          style={{ y: drift }}
          className="flex flex-col items-center text-center w-[var(--container)] mx-auto gap-[clamp(1rem,2vw,1.75rem)] will-change-transform"
        >
          <p className="sr-only">{brand}</p>
          <div
            ref={brandBox}
            data-hero-wordmark
            aria-hidden="true"
            className="mx-auto w-[calc(var(--container)*0.85)] whitespace-nowrap lg:w-[calc(var(--container)*0.55)] text-center font-[family-name:var(--font-heading)] text-[length:10rem] font-semibold leading-[0.8] tracking-[-0.03em] text-foreground drop-shadow-lg"
          >
            <div ref={brandRow} className="inline-flex">
              {letters.map((char, i) => (
                <div key={i} className="inline-block overflow-hidden pb-[0.15em] -mb-[0.15em]">
                  <div className="whitespace-pre">{char}</div>
                </div>
              ))}
            </div>
          </div>

          {title && (
            <h1
              aria-label={title}
              className="w-full font-[family-name:var(--font-heading)] text-[length:clamp(3.5rem,10vw,5.5rem)] font-semibold uppercase leading-[0.85] tracking-[-0.03em] text-foreground drop-shadow-md"
            >
              {lines.map((words, l) => (
                <FitLine key={l} text={words.join(" ")} className={l === 0 ? "text-secondary" : "mt-[clamp(0.4rem,0.8vw,0.75rem)] leading-none tracking-[0.02em] text-foreground"}>
                  {words.map((word, w) => {
                    const index = wordIndex++;
                    return (
                      <div key={w} className="overflow-hidden pt-[0.1em] -mt-[0.1em] pb-[0.15em] -mb-[0.15em]">
                        <motion.div
                          initial={reduce ? false : { y: "110%" }}
                          animate={show({ y: "0%" })}
                          transition={{ duration: slow, ease, delay: 0.2 + index * 0.045 }}
                          className="whitespace-nowrap"
                        >
                          {word}
                        </motion.div>
                      </div>
                    );
                  })}
                </FitLine>
              ))}
            </h1>
          )}

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={show({ opacity: 1, y: 0 })}
              transition={{ duration: slow, ease, delay: 0.45 }}
              className="max-w-[26rem] text-balance text-[length:clamp(1.125rem,1.8vw,1.5rem)] leading-[1.1] tracking-[-0.02em] text-foreground/95 drop-shadow-sm font-sans"
            >
              {description}
            </motion.p>
          )}

          {primaryButton && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={show({ opacity: 1, y: 0 })}
              transition={{ duration: slow, ease, delay: 0.05 }}
              className="mt-1"
            >
              <MoreArrowPill text={primaryButton.text} href={primaryButton.href} />
            </motion.div>
          )}
        </motion.div>

        {items.length > 0 && (
          <div className="relative z-20 mx-auto w-full max-w-[var(--container)] px-3 mt-[clamp(2.5rem,5vw,4rem)] mb-[clamp(1.5rem,3vw,2.5rem)]">
            <ul className="flex flex-row items-start justify-center gap-[8px] sm:gap-[24px] w-full">
              {items.map((item, i) => {
                const isCenter = i === 1 || (items.length !== 3 && i === Math.floor(items.length / 2));
                const rawValue = item.value;
                const formattedValue = (rawValue === "150x200" || rawValue === "150 x 200" || rawValue === "150 × 200")
                  ? "150 × 200"
                  : (item.unit && item.unit !== "%" && item.unit !== "cm" ? `${rawValue}${item.unit}` : (item.unit === "%" ? `${rawValue}%` : rawValue));

                return (
                  <li key={`${i}-${item.title}`} className="shrink-0">
                    <motion.div
                      initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                      animate={show({ scale: 1, opacity: 1 })}
                      transition={{
                        scale: { type: "spring", stiffness: 260, damping: 14, delay: 0.2 + i * 0.08 },
                        opacity: { duration: 0.3, delay: 0.2 + i * 0.08 },
                      }}
                      style={{ borderRadius: "50%" }}
                      className={cn(
                        "flex flex-col items-center justify-center text-center select-none overflow-hidden rounded-full bg-background/90 backdrop-blur-md text-foreground border border-border/60 shadow-2xl",
                        isCenter
                          ? "w-[128px] h-[128px] sm:w-[200px] sm:h-[200px] p-[10px] sm:p-[20px]"
                          : "w-[92px] h-[92px] sm:w-[140px] sm:h-[140px] p-[8px] sm:p-[20px] -mt-[16px] sm:-mt-[28px]"
                      )}
                    >
                      {isCenter ? (
                        <>
                          <span className="whitespace-nowrap font-[family-name:var(--font-heading)] font-semibold leading-none tracking-tight text-[24px] sm:text-[clamp(26px,3vw,36px)]">
                            {formattedValue}
                          </span>
                          {item.unit && (
                            <span className="text-[10px] sm:text-[12px] font-sans font-medium uppercase tracking-wider opacity-80 mt-0.5 sm:mt-1 leading-none">
                              {item.unit}
                            </span>
                          )}
                          <span className="text-[10px] sm:text-[12px] font-[family-name:var(--font-heading)] font-medium leading-tight tracking-tight text-foreground/90 mt-0.5 sm:mt-1 max-w-[90%]">
                            {item.title}
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="whitespace-nowrap font-[family-name:var(--font-heading)] font-semibold leading-none tracking-tight text-[22px] sm:text-[clamp(26px,3vw,34px)]">
                            {formattedValue}
                          </span>
                          <span className="text-[10px] sm:text-[12px] font-[family-name:var(--font-heading)] font-medium leading-tight tracking-tight text-foreground/90 mt-0.5 sm:mt-1 max-w-[90%]">
                            {item.title}
                          </span>
                        </>
                      )}
                    </motion.div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {marquee && <CurvedMarquee text={marquee} />}
      </div>
    </section>
  );
};

export default HeroWordmarkProduct;
