"use client";

import Link from "next/link";
import {
  Children,
  Fragment,
  isValidElement,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import Magnetic from "@/components/motion/Magnetic";
import TextDecode from "@/components/wensity/TextDecode";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "pill" | "ghost";
export type ButtonSize = "sm" | "md" | "lg" | "icon" | "none";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "rounded-full bg-brand font-bold text-black transition-colors hover:bg-brand-bright",
  secondary:
    "rounded-full bg-white font-semibold text-black shadow-[0_0_30px_rgba(250,122,69,0.35)] transition-transform hover:-translate-y-0.5",
  outline:
    "rounded-full border border-white/20 font-semibold text-white transition-colors hover:border-brand hover:text-brand",
  pill:
    "rounded-full border border-white/15 font-normal text-white/70 transition-colors hover:border-brand hover:text-brand",
  ghost:
    "font-semibold text-brand transition-colors hover:text-brand-bright",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-6 py-3.5 text-sm",
  lg: "px-7 py-4 text-sm",
  icon: "h-10 w-10",
  none: "",
};

type BaseProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  loading?: boolean;
  decode?: boolean;
  decodeDuration?: number;
  className?: string;
};

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;
function renderDecodedChildren(children: ReactNode, duration: number): ReactNode {
  return Children.map(children, (child) => {
    if (typeof child === "string") {
      const text = child.trim();
      if (!text) return child;
      return (
        <TextDecode
          as="span"
          text={text}
          characters="alphanumeric"
          duration={duration}
        />
      );
    }

    if (isValidElement<{ children?: ReactNode }>(child)) {
      if (child.type === TextDecode) return child;
      if (child.type === Fragment) {
        return renderDecodedChildren(child.props.children, duration);
      }
    }

    return child;
  });
}

/** Universal button and link CTA supporting Next.js routes, external links, and form actions. */
export default function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = variant === "ghost" ? "none" : "md",
    magnetic = false,
    loading = false,
    decode = true,
    decodeDuration = 0.5,
    className,
    ...rest
  } = props;

  const content = decode ? renderDecodedChildren(children, decodeDuration) : children;

  const classes = cn(
    "group inline-flex items-center justify-center gap-2 disabled:pointer-events-none disabled:opacity-60",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  const wrapMagnetic = (node: ReactNode) =>
    magnetic ? <Magnetic>{node}</Magnetic> : node;

  if (typeof props.href === "string") {
    const { href, ...anchorProps } = rest as Omit<ButtonAsLink, keyof BaseProps>;
    const isInternal = href.startsWith("/") && !href.startsWith("//");

    if (isInternal) {
      return wrapMagnetic(
        <Link href={href} className={classes} {...anchorProps}>
          {content}
        </Link>,
      );
    }

    return wrapMagnetic(
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>,
    );
  }

  const { type = "button", disabled, ...buttonProps } = rest as Omit<
    ButtonAsButton,
    keyof BaseProps
  >;

  return wrapMagnetic(
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={classes}
      {...buttonProps}
    >
      {content}
    </button>,
  );
}
