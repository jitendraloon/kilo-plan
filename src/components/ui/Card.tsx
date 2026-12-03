import React from "react";
import { cn } from "@/lib/utils";

export function Card({ children, className, variant = "default" }: { children: React.ReactNode; className?: string; variant?: "default" | "insight" | "bordered" }) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.05)]",
        variant === "insight" && "bg-[hsl(var(--insight-surface,220_14%_96%))]",
        className
      )}
    >
      {children}
    </div>
  );
}
