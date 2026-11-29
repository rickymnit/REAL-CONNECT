import { Facebook, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

type Variant = "solid" | "glass" | "light" | "link";

const styles: Record<Variant, string> = {
  // Primary CTA on light backgrounds — Jaipur pink → rani → marigold (Instagram-like warmth)
  solid:
    "px-6 py-3 rounded-full text-white font-medium bg-gradient-to-r from-primary via-secondary to-[#D9822B] shadow-lg shadow-secondary/30 hover:brightness-110 hover:shadow-secondary/50",
  // On dark/plum or photo backgrounds
  glass: "glass-dark px-6 py-3 rounded-full text-white font-medium hover:bg-white/20",
  // Soft secondary on light backgrounds
  light:
    "px-6 py-3 rounded-full font-medium text-primary-600 bg-white/70 border border-white hover:bg-white",
  // Inline text link
  link: "font-medium text-primary-600 hover:text-secondary underline-offset-4 hover:underline",
};

/** External link to the church Instagram. Opens in a new tab. */
export function InstagramLink({
  variant = "solid",
  children,
  className,
  href = site.instagram.url,
  iconSize = 18,
}: {
  variant?: Variant;
  children?: React.ReactNode;
  className?: string;
  href?: string;
  iconSize?: number;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all", styles[variant], className)}
    >
      <Instagram size={iconSize} aria-hidden="true" />
      {children ?? <>Follow {site.instagram.handle}</>}
      <span className="sr-only"> (opens Instagram in a new tab)</span>
    </a>
  );
}

/** External link to the church Facebook page. Opens in a new tab. */
export function FacebookLink({
  variant = "light",
  children,
  className,
  href = site.facebook.url,
  iconSize = 18,
}: {
  variant?: Variant;
  children?: React.ReactNode;
  className?: string;
  href?: string;
  iconSize?: number;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all", styles[variant], className)}
    >
      <Facebook size={iconSize} aria-hidden="true" />
      {children ?? <>Follow us on Facebook</>}
      <span className="sr-only"> (opens Facebook in a new tab)</span>
    </a>
  );
}
