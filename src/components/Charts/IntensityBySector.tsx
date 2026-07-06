"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useCharts } from "@/hooks/useCharts";
import { ChartCard } from "./ChartCard";
import { ChartSkeleton } from "./ChartSkeleton";

const CHART_COLORS = [
  "#7c3aed", "#a855f7", "#c084fc", "#e879f9",
  "#818cf8", "#6366f1", "#4f46e5", "#4338ca",
];

export function IntensityBySector() {
  const { data, loading, error } = useCharts("sector");

  if (loading) return <ChartSkeleton title="Intensity by Sector" />;

  if (error || !data.length)
    return (
      <ChartCard title="Intensity by Sector" description="Sum of intensity grouped by sector">
        <div className="flex h-64 items-center justify-center text-muted-foreground text-sm">
          {error ?? "No data available"}
        </div>
      </ChartCard>
    );

  const chartData = data.slice(0, 10).map((d) => ({
    name: String(d.sector ?? d[Object.keys(d).find(k => k !== "value" && k !== "count" && k !== "avgIntensity" && k !== "avgLikelihood" && k !== "avgRelevance") ?? ""] ?? "—").slice(0, 16),
    value: d.value,
    count: d.count,
  }));

  return (
    <ChartCard title="Intensity by Sector" description="Sum of intensity grouped by sector">
      <ResponsiveContainer width="100%" height={264}>
        <BarChart data={chartData} margin={{ top: 0, right: 8, left: -20, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="name"
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
            angle={-35}
            textAnchor="end"
            interval={0}
          />
          <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }} />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {chartData.map((_, i) => (
              <rect key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
