import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "gold" | "burgundy" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white shadow-softpink hover:bg-magenta hover:shadow-cardpink hover:-translate-y-0.5",
  outline:
    "border border-gold/70 bg-white/70 text-burgundy hover:border-gold hover:bg-softpink/60 hover:-translate-y-0.5",
  gold: "border border-champagne bg-champagne/25 text-burgundy hover:bg-champagne/45 hover:-translate-y-0.5",
  burgundy:
    "bg-burgundy text-ivory hover:bg-primary hover:-translate-y-0.5",
  ghost: "text-primary underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-6 py-2.5",
  lg: "min-h-12 px-8 py-3 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & { href: string };

export default function Button(
  props: ButtonAsButton | ButtonAsLink,
): React.JSX.Element {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
  } = props;
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if ("href" in props && props.href) {
    const { href, ...rest } = props as ButtonAsLink;
    const isExternal = /^https?:|^tel:|^mailto:|^sms:/i.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const { variant: _variant, size: _size, className: _class, children: _children, ...rest } =
    props as ButtonAsButton;
  void _variant;
  void _size;
  void _class;
  void _children;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
