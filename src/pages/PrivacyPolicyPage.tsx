import { useEffect, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Calendar,
  Database,
  CreditCard,
  MailCheck,
  Users,
  ShieldCheck,
} from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import MoreTwoTone from "@/components/kit/MoreTwoTone";
import MoreArrowPill from "@/components/kit/MoreArrowPill";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

type PolicyItem = {
  id: string;
  label: string;
  content: ReactNode;
  icon: typeof Calendar;
};

const POLICY_ITEMS: PolicyItem[] = [
  {
    id: "last-updated",
    label: "Last updated:",
    content: " January 2, 2027",
    icon: Calendar,
  },
  {
    id: "what-we-collect",
    label: "What we collect:",
    content:
      " your name, email, shipping address and phone number when you order or join our email list, plus basic website usage data.",
    icon: Database,
  },
  {
    id: "payments",
    label: "Payments:",
    content: (
      <>
        {" "}processed by Stripe. We never see or store your full card number. See{" "}
        <a
          href="https://stripe.com/privacy"
          className="text-foreground underline decoration-accent decoration-1 underline-offset-[0.25em] transition-opacity duration-300 hover:opacity-75"
        >
          stripe.com/privacy
        </a>
        .
      </>
    ),
    icon: CreditCard,
  },
  {
    id: "how-we-use-it",
    label: "How we use it:",
    content:
      " to ship your order, send updates, answer messages and, only if you joined our list, send emails about our products. Unsubscribe anytime.",
    icon: MailCheck,
  },
  {
    id: "who-we-share-it-with",
    label: "Who we share it with:",
    content:
      " only the companies that help us run the store (Stripe, our supplier, shipping carriers, and website and email providers). We never sell your information.",
    icon: Users,
  },
  {
    id: "your-choices",
    label: "Your choices:",
    content: (
      <>
        {" "}email{" "}
        <a
          href="mailto:GetWrappedStore@gmail.com"
          className="text-foreground underline decoration-accent decoration-1 underline-offset-[0.25em] transition-opacity duration-300 hover:opacity-75"
        >
          GetWrappedStore@gmail.com
        </a>{" "}
        to see, correct or delete your information.
      </>
    ),
    icon: ShieldCheck,
  },
];

export default function PrivacyPolicyPage() {
  const reduce = useReducedMotion();
  const { ease, base, slow } = useKitMotion();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Privacy Policy | Get Wrapped";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <>
      <ScrollToneBackdrop />

      <section
        id="privacy-policy-top"
        data-section="privacy-policy"
        data-webild-section="PrivacyPolicy"
        aria-label="Privacy Policy"
        className="relative bg-background pt-[clamp(8rem,15vw,10.5rem)] pb-[var(--section-space)] text-foreground"
      >
        <div className="mx-auto grid w-[var(--container)] gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-[var(--gap)]">
          <div className="flex flex-col items-start gap-[clamp(1.5rem,3vw,2.5rem)] lg:sticky lg:top-[clamp(7rem,12vw,9rem)]">
            <MoreTwoTone
              tag="h1"
              accent="Privacy"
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
                  <p className="self-center text-[length:var(--text-body)] leading-[1.45] text-muted-foreground [overflow-wrap:anywhere]">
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
