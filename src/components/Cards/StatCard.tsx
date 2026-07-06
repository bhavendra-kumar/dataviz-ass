"use client";
import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDecimal, formatNumber } from "@/utils/format";

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
  format?: "number" | "decimal";
  description?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  color,
  format = "number",
  description,
  className,
}: StatCardProps) {
  const displayValue =
    format === "decimal" ? formatDecimal(value) : formatNumber(value);

  const textColor = color
    .replace("bg-", "text-")
    .replace("-600", "-400")
    .replace("-500", "-400");

  const ringColor = color
    .replace("bg-", "ring-")
    .replace("-600", "-500/30")
    .replace("-500", "-500/30");

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-card/60 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 hover:border-white/20",
        className
      )}
    >
      
      <div
        className={cn(
          "absolute -right-4 -top-4 h-20 w-20 rounded-full opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-20",
          color
        )}
      />

      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold text-foreground tabular-nums">
            {displayValue}
          </p>
          {description && (
            <p className="mt-1 text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 ring-1",
            ringColor
          )}
        >
          <Icon className={cn("h-5 w-5", textColor)} />
        </div>
      </div>
    </div>
  );
}
