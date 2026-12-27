import { BOOKING, SITE } from "../../lib/site";

type Props = {
  variant?: "solid" | "outline" | "quiet";
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Overrides the automatic label. */
  children?: React.ReactNode;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium tracking-wide transition-colors duration-200 whitespace-nowrap";

const variants = {
  solid: "bg-ink text-paper hover:bg-celadon-deep",
  outline:
    "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  quiet: "text-ink underline underline-offset-4 decoration-celadon hover:decoration-ink",
} as const;

const sizes = {
  sm: "px-4 py-2 text-[0.8125rem]",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[0.9375rem]",
} as const;

/**
 * Primary call to action. Links to the online booking URL once one is set in
 * lib/site.ts; until then it places a phone call, which is how the salon books.
 */
export default function BookButton({
  variant = "solid",
  size = "md",
  className = "",
  children,
}: Props) {
  const online = Boolean(BOOKING.url);
  const href = BOOKING.url ?? SITE.phoneHref;

  return (
    <a
      href={href}
      {...(online ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children ?? (online ? "Book online" : `Call to book · ${SITE.phoneDisplay}`)}
    </a>
  );
}
