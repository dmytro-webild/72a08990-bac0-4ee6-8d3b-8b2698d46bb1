import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  DollarSign,
  Palette,
  AlertCircle,
  Truck,
  RotateCcw,
  Copyright,
  Mail,
} from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import MoreTwoTone from "@/components/kit/MoreTwoTone";
import MoreArrowPill from "@/components/kit/MoreArrowPill";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

type PolicyItem = {
  id: string;
  label?: string;
  content: ReactNode;
  icon: typeof DollarSign;
};

const POLICY_ITEMS: PolicyItem[] = [
  {
    id: "prices",
    content:
      "Prices are in US dollars and can change without notice. You pay the price shown at checkout.",
    icon: DollarSign,
  },
  {
    id: "colors",
    content: "Colors may look slightly different on your screen.",
    icon: Palette,
  },
  {
    id: "listing-mistakes",
    content:
      "If a price or product was listed by mistake, we may cancel the order and refund you in full.",
    icon: AlertCircle,
  },
  {
    id: "delivery-times",
    content: "Delivery times are estimates, not guarantees.",
    icon: Truck,
  },
  {
    id: "returns",
    content: (
      <>
        Returns follow our{" "}
        <Link
          to="/refund-policy"
          className="text-foreground underline decoration-accent decoration-1 underline-offset-[0.25em] transition-opacity duration-300 hover:opacity-75"
        >
          Refund Policy
        </Link>
        .
      </>
    ),
    icon: RotateCcw,
  },
  {
    id: "ownership",
    content:
      "Site text, photos and videos belong to Get Wrapped. Please don't copy them.",
    icon: Copyright,
  },
  {
    id: "questions",
    label: "Questions:",
    content: (
      <>
        {" "}
        <a
          href="mailto:GetWrappedStore@gmail.com"
          className="text-foreground underline decoration-accent decoration-1 underline-offset-[0.25em] transition-opacity duration-300 hover:opacity-75"
        >
          GetWrappedStore@gmail.com
        </a>
      </>
    ),
    icon: Mail,
  },
];

export default function TermsOfServicePage() {
  const reduce = useReducedMotion();
  const { ease, base, slow } = useKitMotion();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Terms of Service | Get Wrapped";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <>
      <ScrollToneBackdrop />

      <section
        id="terms-of-service-top"
        data-section="terms-of-service"
        data-webild-section="TermsOfService"
        aria-label="Terms of Service"
        className="relative bg-background pt-[clamp(8rem,15vw,10.5rem)] pb-[var(--section-space)] text-foreground"
      >
        <div className="mx-auto grid w-[var(--container)] gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-[var(--gap)]">
          <div className="flex flex-col items-start gap-[clamp(1.5rem,3vw,2.5rem)] lg:sticky lg:top-[clamp(7rem,12vw,9rem)]">
            <MoreTwoTone
              tag="h1"
              accent="Terms of"
              title="Service"
              accentFirst
              className="max-w-[10em] text-[length:var(--text-h1)]"
            />
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: slow, ease, delay: 0.12 }}
              className="max-w-[26em] text-[length:var(--text-body)] leading-[1.45] text-muted-foreground"
            >
              By using this site or placing an order, you agree to these terms.
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: slow, ease, delay: 0.2 }}
            >
              <MoreArrowPill text="Back to Home" href="/" tone="primary" />
            </motion.div>
          </div>

          <ul className="border-t border-foreground">
            {POLICY_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.li
                  key={item.id}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                  transition={{ duration: base, ease, delay: Math.min(index, 7) * 0.04 }}
                  className="flex items-start gap-4 sm:gap-5 border-b border-foreground/15 py-[clamp(1.1rem,1.8vw,1.5rem)]"
                >
                  <div
                    aria-hidden="true"
                    className="mt-0.5 flex size-[clamp(2.5rem,3.4vw,3rem)] shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground"
                  >
                    <Icon className="size-[1.15rem]" strokeWidth={1.8} />
                  </div>
                  <p className="self-center text-[length:var(--text-body)] leading-[1.45] text-muted-foreground [overflow-wrap:anywhere]">
                    {item.label ? (
                      <strong className="font-medium text-foreground">{item.label}</strong>
                    ) : null}
                    {item.content}
                  </p>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
