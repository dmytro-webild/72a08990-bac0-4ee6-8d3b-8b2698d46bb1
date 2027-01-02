import { useEffect, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  MapPin,
  Truck,
  Clock,
  Calendar,
  Heart,
  PackageSearch,
  MailWarning,
  LifeBuoy,
} from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import MoreTwoTone from "@/components/kit/MoreTwoTone";
import MoreArrowPill from "@/components/kit/MoreArrowPill";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

type PolicyItem = {
  id: string;
  label?: string;
  content: ReactNode;
  icon: typeof MapPin;
};

const POLICY_ITEMS: PolicyItem[] = [
  {
    id: "us-only",
    content: "We ship to US addresses only, including P.O. boxes.",
    icon: MapPin,
  },
  {
    id: "cost",
    label: "Cost:",
    content: " $8 flat per order. Orders of $70 or more (2 or more blankets) ship free.",
    icon: Truck,
  },
  {
    id: "processing",
    label: "Processing:",
    content: " 1–3 business days (Monday to Friday, excluding holidays).",
    icon: Clock,
  },
  {
    id: "delivery",
    label: "Delivery:",
    content: " usually 7–15 business days after your order ships. Busy periods may take longer.",
    icon: Calendar,
  },
  {
    id: "valentines-day",
    label: "Valentine's Day:",
    content: " order by January 20 for the best chance of delivery by February 14. Dates are estimates, not guarantees.",
    icon: Heart,
  },
  {
    id: "tracking",
    label: "Tracking:",
    content: " we'll email your tracking number when your order ships. It can take 2–5 business days to update.",
    icon: PackageSearch,
  },
  {
    id: "wrong-address",
    label: "Wrong address?",
    content: " Email us right away and we'll try to fix it before it ships.",
    icon: MailWarning,
  },
  {
    id: "lost-or-late",
    label: "Lost or late?",
    content: (
      <>
        {" "}If tracking hasn't updated in 10 business days, or it says delivered but you can't find it, email{" "}
        <a
          href="mailto:GetWrappedStore@gmail.com"
          className="text-foreground underline decoration-accent decoration-1 underline-offset-[0.25em] transition-opacity duration-300 hover:opacity-75"
        >
          GetWrappedStore@gmail.com
        </a>{" "}
        and we'll help.
      </>
    ),
    icon: LifeBuoy,
  },
];

export default function ShippingPolicyPage() {
  const reduce = useReducedMotion();
  const { ease, base, slow } = useKitMotion();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Shipping Policy | Get Wrapped";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <>
      <ScrollToneBackdrop />

      <section
        id="shipping-policy-top"
        data-section="shipping-policy"
        data-webild-section="ShippingPolicy"
        aria-label="Shipping Policy"
        className="relative bg-background pt-[clamp(8rem,15vw,10.5rem)] pb-[var(--section-space)] text-foreground"
      >
        <div className="mx-auto grid w-[var(--container)] gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-[var(--gap)]">
          <div className="flex flex-col items-start gap-[clamp(1.5rem,3vw,2.5rem)] lg:sticky lg:top-[clamp(7rem,12vw,9rem)]">
            <MoreTwoTone
              tag="h1"
              accent="Shipping"
              title="Policy"
              accentFirst
              className="max-w-[10em] text-[length:var(--text-h1)]"
            />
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
                  <p className="self-center text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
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
