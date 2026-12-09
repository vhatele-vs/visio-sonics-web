import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hover?: boolean;
}

export default function Card({
  children,
  hover = true,
  className = "",
  ...props
}: CardProps) {
  const styles = [
    "rounded-(--vs-radius)",
    "border border-white/10",
    "bg-surface",
    "p-6 sm:p-8",
    "transition-all duration-300",

    hover
      ? "hover:border-(--vs-accent) hover:bg-surface-raised"
      : "",

    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={styles}
      {...props}
    >
      {children}
    </div>
  );
}
