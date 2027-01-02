import { useEffect, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  RotateCcw,
  ShieldAlert,
  Mail,
  Truck,
  CreditCard,
  RefreshCw,
} from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import MoreTwoTone from "@/components/kit/MoreTwoTone";
import MoreArrowPill from "@/components/kit/MoreArrowPill";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

type PolicyItem = {
  id: string;
  label: string;
  content: ReactNode;
  icon: typeof RotateCcw;
};

const POLICY_ITEMS: PolicyItem[] = [
  {
    id: "30-day-returns",
    label: "30-day returns:",
    content: " request a return within 30 days of receiving your order. The item must be unused, unwashed and in its original condition and packaging.",
    icon: RotateCcw,
  },
  {
    id: "damaged-defective-wrong",
    label: "Damaged, defective or wrong item:",
    content: " email us within 7 days of delivery with your order number and a photo. We'll send a free replacement or full refund, and you won't pay return shipping.",
    icon: ShieldAlert,
  },
  {
    id: "start-a-return",
    label: "To start a return:",
    content: (
      <>
        {" "}email{" "}
        <a
          href="mailto:GetWrappedStore@gmail.com"
          className="text-foreground underline decoration-accent decoration-1 underline-offset-[0.25em] transition-opacity duration-300 hover:opacity-75"
        >
          GetWrappedStore@gmail.com
        </a>{" "}
        with your order number and reason. Please wait for our instructions and return address before sending anything back.
      </>
    ),
    icon: Mail,
  },
  {
    id: "return-shipping",
    label: "Return shipping:",
    content: " you pay return shipping unless the mistake was ours. Original shipping charges are non-refundable.",
    icon: Truck,
  },
  {
    id: "refunds",
    label: "Refunds:",
    content: " once we receive and check your return, approved refunds go back to your original payment method within 5–10 business days.",
    icon: CreditCard,
  },
  {
    id: "exchanges",
    label: "Exchanges:",
    content: " return the one you have and place a new order.",
    icon: RefreshCw,
  },
];

export default function RefundPolicyPage() {
  const reduce = useReducedMotion();
  const { ease, base, slow } = useKitMotion();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Refund Policy | Get Wrapped";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <>
      <ScrollToneBackdrop />

      <section
        id="refund-policy-top"
        data-section="refund-policy"
        data-webild-section="RefundPolicy"
        aria-label="Refund Policy"
        className="relative bg-background pt-[clamp(8rem,15vw,10.5rem)] pb-[var(--section-space)] text-foreground"
      >
        <div className="mx-auto grid w-[var(--container)] gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-[var(--gap)]">
          <div className="flex flex-col items-start gap-[clamp(1.5rem,3vw,2.5rem)] lg:sticky lg:top-[clamp(7rem,12vw,9rem)]">
            <MoreTwoTone
              tag="h1"
              accent="Refund"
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
                    <strong className="font-medium text-foreground">{item.label}</strong>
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
