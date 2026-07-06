"use client";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useCharts } from "@/hooks/useCharts";
import { ChartCard } from "./ChartCard";
import { ChartSkeleton } from "./ChartSkeleton";

export function SectorRadar() {
  const { data, loading, error } = useCharts("sector");

  if (loading) return <ChartSkeleton title="Sector Comparison (Radar)" />;

  if (error || !data.length)
    return (
      <ChartCard title="Sector Comparison (Radar)" description="Multi-metric sector comparison">
        <div className="flex h-64 items-center justify-center text-muted-foreground text-sm">
          {error ?? "No data available"}
        </div>
      </ChartCard>
    );

  const chartData = data.slice(0, 8).map((d) => ({
    sector: String(d.sector ?? "—").slice(0, 12),
    intensity: Math.round(d.avgIntensity * 10) / 10,
    likelihood: Math.round(d.avgLikelihood * 10) / 10,
    relevance: Math.round(d.avgRelevance * 10) / 10,
  }));

  return (
    <ChartCard title="Sector Comparison" description="Avg intensity, likelihood, relevance by sector">
      <ResponsiveContainer width="100%" height={264}>
        <RadarChart data={chartData}>
          <PolarGrid stroke="rgba(255,255,255,0.08)" />
          <PolarAngleAxis
            dataKey="sector"
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
          />
          <PolarRadiusAxis
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 9 }}
            angle={30}
          />
          <Radar
            name="Intensity"
            dataKey="intensity"
            stroke="#7c3aed"
            fill="#7c3aed"
            fillOpacity={0.25}
          />
          <Radar
            name="Likelihood"
            dataKey="likelihood"
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.15}
          />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Legend wrapperStyle={{ fontSize: "11px" }} />
        </RadarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
