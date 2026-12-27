import Link from "next/link";
import type { ComponentProps } from "react";

export type ButtonVariant = "solid" | "line" | "invert";

const variants: Record<ButtonVariant, string> = {
  solid: "btn-solid",
  line: "btn-line",
  invert: "btn-invert",
};

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  className?: string;
};

export default function Button({
  variant = "solid",
  className = "",
  ...props
}: Props) {
  return (
    <Link {...props} className={`btn ${variants[variant]} ${className}`.trim()} />
  );
}
