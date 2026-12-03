import React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "success";
type Size = "sm" | "md" | "lg";

export function Button({
  children,
  variant = "primary",
  size = "md",
  loading,
  fullWidth,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
}) {
  const base = "inline-flex items-center justify-center rounded-[var(--radius-control)] font-medium transition focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:opacity-50";
  const sizes = { sm: "h-8 px-3 text-xs", md: "h-10 px-4 text-sm", lg: "h-12 px-6 text-base" };
  const variants: Record<Variant, string> = {
    primary: "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]",
    secondary: "bg-[hsl(var(--muted))] text-[hsl(var(--foreground))]",
    outline: "border border-[hsl(var(--border))] bg-transparent",
    ghost: "bg-transparent hover:bg-[hsl(var(--muted))]",
    danger: "bg-[hsl(var(--danger))] text-white",
    success: "bg-[hsl(var(--success))] text-white",
  };
  return (
    <button
      className={cn(base, sizes[size], variants[variant], fullWidth && "w-full", className)}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? "Loading…" : children}
    </button>
  );
}
