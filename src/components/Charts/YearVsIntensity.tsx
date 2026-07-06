"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useCharts } from "@/hooks/useCharts";
import { ChartCard } from "./ChartCard";
import { ChartSkeleton } from "./ChartSkeleton";

export function YearVsIntensity() {
  const { data, loading, error } = useCharts("end_year");

  if (loading) return <ChartSkeleton title="Year vs Intensity" />;

  if (error || !data.length)
    return (
      <ChartCard title="Year vs Intensity" description="Average intensity over end years">
        <div className="flex h-64 items-center justify-center text-muted-foreground text-sm">
          {error ?? "No data available"}
        </div>
      </ChartCard>
    );

  const chartData = data
    .filter((d) => d.end_year && String(d.end_year).match(/^\d{4}$/))
    .sort((a, b) => Number(a.end_year) - Number(b.end_year))
    .map((d) => ({
      year: String(d.end_year),
      intensity: Math.round(d.avgIntensity * 10) / 10,
      likelihood: Math.round(d.avgLikelihood * 10) / 10,
    }));

  return (
    <ChartCard title="Year vs Intensity" description="Average intensity and likelihood over end years">
      <ResponsiveContainer width="100%" height={264}>
        <LineChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="year"
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
          />
          <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Legend wrapperStyle={{ fontSize: "11px" }} />
          <Line
            type="monotone"
            dataKey="intensity"
            stroke="#7c3aed"
            strokeWidth={2}
            dot={{ r: 3, fill: "#7c3aed" }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="likelihood"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ r: 3, fill: "#10b981" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
