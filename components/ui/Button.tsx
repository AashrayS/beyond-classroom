import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";

type Variant = "sun" | "outline" | "ink";

const styles: Record<Variant, string> = {
  sun: "bg-sun text-ink hover:bg-sun-deep shadow-[0_4px_0_0_#c98e00] active:translate-y-[2px] active:shadow-[0_2px_0_0_#c98e00]",
  ink: "bg-ink text-cream hover:bg-ink-2 shadow-[0_4px_0_0_#000] active:translate-y-[2px] active:shadow-[0_2px_0_0_#000]",
  outline: "border-2 border-cream text-cream hover:bg-cream hover:text-ink",
};

export function buttonClass(variant: Variant = "sun", size: "md" | "lg" = "md") {
  const sz = size === "lg" ? "px-7 py-4 text-lg" : "px-5 py-3 text-base";
  return `group inline-flex items-center justify-center gap-2 rounded-xl font-display font-semibold transition-all duration-200 ${sz} ${styles[variant]}`;
}

export function Button({
  variant = "sun",
  size = "md",
  arrow = true,
  className = "",
  children,
  ...rest
}: ComponentProps<"a"> & { variant?: Variant; size?: "md" | "lg"; arrow?: boolean }) {
  return (
    <a className={`${buttonClass(variant, size)} ${className}`} {...rest}>
      {children}
      {arrow && (
        <ArrowRight aria-hidden className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </a>
  );
}
