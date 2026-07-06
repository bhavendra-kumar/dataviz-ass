"use client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useCharts } from "@/hooks/useCharts";
import { ChartCard } from "./ChartCard";
import { ChartSkeleton } from "./ChartSkeleton";

export function TopicDistribution() {
  const { data, loading, error } = useCharts("topic");

  if (loading) return <ChartSkeleton title="Topic Distribution" />;

  if (error || !data.length)
    return (
      <ChartCard title="Topic Distribution" description="Record count distribution by topic">
        <div className="flex h-64 items-center justify-center text-muted-foreground text-sm">
          {error ?? "No data available"}
        </div>
      </ChartCard>
    );

  const chartData = data.slice(0, 15).map((d, i) => ({
    name: String(d.topic ?? "—").slice(0, 14),
    count: d.count,
    index: i,
  }));

  return (
    <ChartCard title="Topic Distribution" description="Record count distribution across top topics">
      <ResponsiveContainer width="100%" height={264}>
        <AreaChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 40 }}>
          <defs>
            <linearGradient id="topicGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
            </linearGradient>
          </defs>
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
          <Area
            type="monotone"
            dataKey="count"
            stroke="#7c3aed"
            strokeWidth={2}
            fill="url(#topicGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
