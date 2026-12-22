import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

const variants = {
  contact: "w-full rounded-lg bg-accent px-6 py-3 text-on-accent hover:bg-accent-hover md:w-auto md:shrink-0",
  primary: "rounded-md bg-accent px-3 text-on-accent hover:bg-accent-hover sm:px-5",
  text: "text-accent underline-offset-4 hover:underline",
};

type ButtonProps = {
  children: ReactNode;
  variant?: keyof typeof variants;
} & (
  | { href: string; newTab?: boolean; onClick?: never; disabled?: never; type?: never }
  | {
      href?: never;
      onClick?: ComponentPropsWithoutRef<"button">["onClick"];
      disabled?: boolean;
      type?: "button" | "submit" | "reset";
    }
);

export default function Button({ children, variant = "primary", ...props }: ButtonProps) {
  const className = `inline-flex min-h-11 items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap text-control font-semibold ${variants[variant]}`;

  if (props.href !== undefined) {
    if (props.href.startsWith("https://") || props.href.startsWith("mailto:")) {
      return (
        <a href={props.href} className={className}
          target={props.newTab ? "_blank" : undefined}
          rel={props.newTab ? "noopener noreferrer" : undefined}>
          {children}
          {props.newTab && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      );
    }

    return <Link href={props.href} className={className}>{children}</Link>;
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      className={`${className} cursor-pointer disabled:cursor-not-allowed disabled:opacity-50`}
    >
      {children}
    </button>
  );
}
