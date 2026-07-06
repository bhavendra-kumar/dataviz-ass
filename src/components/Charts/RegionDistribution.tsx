"use client";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useCharts } from "@/hooks/useCharts";
import { ChartCard } from "./ChartCard";
import { ChartSkeleton } from "./ChartSkeleton";

const COLORS = [
  "#7c3aed", "#a855f7", "#c084fc", "#e879f9",
  "#818cf8", "#6366f1", "#f59e0b", "#10b981",
  "#3b82f6", "#ef4444",
];

export function RegionDistribution() {
  const { data, loading, error } = useCharts("region");

  if (loading) return <ChartSkeleton title="Region Distribution" />;

  if (error || !data.length)
    return (
      <ChartCard title="Region Distribution" description="Record distribution by region">
        <div className="flex h-64 items-center justify-center text-muted-foreground text-sm">
          {error ?? "No data available"}
        </div>
      </ChartCard>
    );

  const chartData = data.slice(0, 10).map((d) => ({
    name: String(d.region ?? "—"),
    value: d.count,
  }));

  return (
    <ChartCard title="Region Distribution" description="Record distribution by region">
      <ResponsiveContainer width="100%" height={264}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="45%"
            outerRadius={90}
            innerRadius={45}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
