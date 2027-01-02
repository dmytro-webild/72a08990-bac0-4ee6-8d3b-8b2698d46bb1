import { useEffect, type ComponentType, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Mail, Phone, Instagram, MapPin, RotateCcw } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";
import MoreTwoTone from "@/components/kit/MoreTwoTone";
import MoreArrowPill from "@/components/kit/MoreArrowPill";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";

type IconComponent = ComponentType<{
  className?: string;
  strokeWidth?: number;
  "aria-hidden"?: boolean | "true" | "false";
}>;

const TikTokIcon: IconComponent = ({ className, "aria-hidden": ariaHidden }) => (
  <svg viewBox="0 0 24 24" aria-hidden={ariaHidden} className={className} fill="currentColor">
    <path d="M14.5 2h3a5 5 0 004.5 4.5v3a8 8 0 01-4.5-1.4V15a7 7 0 11-7-7v3.2A3.8 3.8 0 1014.5 15z" />
  </svg>
);

type ContactItem = {
  id: string;
  label?: string;
  content: ReactNode;
  icon: IconComponent;
};

const CONTACT_ITEMS: ContactItem[] = [
  {
    id: "email",
    label: "Email:",
    content: (
      <>
        {" "}
        <a
          href="mailto:GetWrappedStore@gmail.com"
          className="text-foreground underline decoration-accent decoration-1 underline-offset-[0.25em] transition-opacity duration-300 hover:opacity-75"
        >
          GetWrappedStore@gmail.com
        </a>{" "}
        (we reply within 1 business day)
      </>
    ),
    icon: Mail,
  },
  {
    id: "phone",
    label: "Phone:",
    content: (
      <>
        {" "}
        <a
          href="tel:+14144652548"
          className="text-foreground underline decoration-accent decoration-1 underline-offset-[0.25em] transition-opacity duration-300 hover:opacity-75"
        >
          (414) 465-2548
        </a>
      </>
    ),
    icon: Phone,
  },
  {
    id: "instagram",
    label: "Instagram:",
    content: (
      <>
        {" "}
        <a
          href="https://www.instagram.com/getwrappedstore"
          className="text-foreground underline decoration-accent decoration-1 underline-offset-[0.25em] transition-opacity duration-300 hover:opacity-75"
        >
          @getwrappedstore
        </a>
      </>
    ),
    icon: Instagram,
  },
  {
    id: "tiktok",
    label: "TikTok:",
    content: (
      <>
        {" "}
        <a
          href="https://www.tiktok.com/@get.wrapped"
          className="text-foreground underline decoration-accent decoration-1 underline-offset-[0.25em] transition-opacity duration-300 hover:opacity-75"
        >
          @get.wrapped
        </a>
      </>
    ),
    icon: TikTokIcon,
  },
  {
    id: "mailing-address",
    label: "Mailing address:",
    content: " Get Wrapped, 1835 E. Edgewood Dr., Suite 105 - 549, Appleton, WI 54913, United States",
    icon: MapPin,
  },
  {
    id: "returns-note",
    content: "Please email us before sending a return.",
    icon: RotateCcw,
  },
];

export default function ContactPage() {
  const reduce = useReducedMotion();
  const { ease, base, slow } = useKitMotion();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Contact | Get Wrapped";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <>
      <ScrollToneBackdrop />

      <section
        id="contact-top"
        data-section="contact-page"
        data-webild-section="ContactPage"
        aria-label="Contact"
        className="relative bg-background pt-[clamp(8rem,15vw,10.5rem)] pb-[var(--section-space)] text-foreground"
      >
        <div className="mx-auto grid w-[var(--container)] gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-[5fr_7fr] lg:items-start lg:gap-[var(--gap)]">
          <div className="flex flex-col items-start gap-[clamp(1.5rem,3vw,2.5rem)] lg:sticky lg:top-[clamp(7rem,12vw,9rem)]">
            <MoreTwoTone
              tag="h1"
              accent="Contact"
              title="Us"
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
            {CONTACT_ITEMS.map((item, index) => {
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
