"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useCharts } from "@/hooks/useCharts";
import { ChartCard } from "./ChartCard";
import { ChartSkeleton } from "./ChartSkeleton";

const GRADIENT_COLORS = [
  "#7c3aed", "#8b3cf7", "#9a3ef8", "#a840f9",
  "#b342fa", "#be45fb", "#c948fc", "#d44afd",
  "#de4cfe", "#e94eff",
];

export function TopCountries() {
  const { data, loading, error } = useCharts("country");

  if (loading) return <ChartSkeleton title="Top Countries" />;

  if (error || !data.length)
    return (
      <ChartCard title="Top Countries" description="Record count by country">
        <div className="flex h-64 items-center justify-center text-muted-foreground text-sm">
          {error ?? "No data available"}
        </div>
      </ChartCard>
    );

  const chartData = data.slice(0, 10).map((d) => ({
    name: String(d.country ?? "—").slice(0, 14),
    count: d.count,
    intensity: Math.round(d.avgIntensity * 10) / 10,
  }));

  return (
    <ChartCard title="Top Countries" description="Top 10 countries by record count">
      <ResponsiveContainer width="100%" height={264}>
        <BarChart
          layout="vertical"
          data={chartData}
          margin={{ top: 0, right: 16, left: 8, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={90}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
          />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {chartData.map((_, i) => (
              <Cell key={i} fill={GRADIENT_COLORS[i % GRADIENT_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
