import type { ReactNode } from "react";

const styles = {
  inline: "inline",
  technology: "bg-subtle px-2.5 py-1 font-medium",
  built: "border border-accent px-2 py-0.5 font-semibold text-accent",
  planned: "border border-secondary px-2 py-0.5 font-semibold text-secondary",
  live: "border border-success px-2 py-0.5 font-semibold text-success",
};

type BadgeProps = {
  children: ReactNode;
  variant?: keyof typeof styles;
};

export default function Badge({ children, variant = "technology" }: BadgeProps) {
  const base = variant === "inline" ? "" : "inline-flex rounded-md text-badge";

  return (
    <span className={`${base} ${styles[variant]}`}>
      {children}
    </span>
  );
}
