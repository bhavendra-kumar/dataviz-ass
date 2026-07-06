"use client";
import {
  Database,
  Globe,
  Lightbulb,
  MapPin,
  Radio,
  Zap,
  Star,
  Activity,
  Layers,
} from "lucide-react";
import { StatCard } from "@/components/Cards/StatCard";
import { StatCardSkeleton } from "@/components/Cards/StatCardSkeleton";
import { useStats } from "@/hooks/useStats";

const STAT_CONFIGS = [
  {
    key: "totalRecords" as const,
    title: "Total Records",
    icon: Database,
    color: "bg-violet-600",
    format: "number" as const,
    description: "Records in database",
  },
  {
    key: "totalCountries" as const,
    title: "Countries",
    icon: Globe,
    color: "bg-blue-600",
    format: "number" as const,
    description: "Unique countries",
  },
  {
    key: "totalTopics" as const,
    title: "Topics",
    icon: Lightbulb,
    color: "bg-amber-500",
    format: "number" as const,
    description: "Distinct topics",
  },
  {
    key: "totalRegions" as const,
    title: "Regions",
    icon: MapPin,
    color: "bg-emerald-600",
    format: "number" as const,
    description: "Geographic regions",
  },
  {
    key: "totalSources" as const,
    title: "Sources",
    icon: Radio,
    color: "bg-rose-600",
    format: "number" as const,
    description: "Unique sources",
  },
  {
    key: "avgIntensity" as const,
    title: "Avg Intensity",
    icon: Zap,
    color: "bg-orange-500",
    format: "decimal" as const,
    description: "Average intensity score",
  },
  {
    key: "avgRelevance" as const,
    title: "Avg Relevance",
    icon: Star,
    color: "bg-pink-600",
    format: "decimal" as const,
    description: "Average relevance score",
  },
  {
    key: "avgLikelihood" as const,
    title: "Avg Likelihood",
    icon: Activity,
    color: "bg-cyan-600",
    format: "decimal" as const,
    description: "Average likelihood score",
  },
  {
    key: "totalSectors" as const,
    title: "Sectors",
    icon: Layers,
    color: "bg-indigo-600",
    format: "number" as const,
    description: "Industry sectors",
  },
];

export function StatsSection() {
  const { data, loading, error } = useStats();

  if (error) {
    return (
      <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
        Failed to load statistics: {error}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-9">
      {loading
        ? Array.from({ length: 9 }).map((_, i) => <StatCardSkeleton key={i} />)
        : STAT_CONFIGS.map((cfg) => (
            <StatCard
              key={cfg.key}
              title={cfg.title}
              value={data?.[cfg.key] ?? 0}
              icon={cfg.icon}
              color={cfg.color}
              format={cfg.format}
              description={cfg.description}
            />
          ))}
    </div>
  );
}
