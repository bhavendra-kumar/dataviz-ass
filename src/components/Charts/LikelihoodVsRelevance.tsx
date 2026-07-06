"use client";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ZAxis,
} from "recharts";
import { useCharts } from "@/hooks/useCharts";
import { ChartCard } from "./ChartCard";
import { ChartSkeleton } from "./ChartSkeleton";

export function LikelihoodVsRelevance() {
  const { data, loading, error } = useCharts("sector");

  if (loading) return <ChartSkeleton title="Likelihood vs Relevance" />;

  if (error || !data.length)
    return (
      <ChartCard title="Likelihood vs Relevance" description="Scatter of avg likelihood vs avg relevance by sector">
        <div className="flex h-64 items-center justify-center text-muted-foreground text-sm">
          {error ?? "No data available"}
        </div>
      </ChartCard>
    );

  const chartData = data.map((d) => ({
    x: Math.round(d.avgLikelihood * 10) / 10,
    y: Math.round(d.avgRelevance * 10) / 10,
    z: d.count,
    name: String(d.sector ?? "—"),
  }));

  return (
    <ChartCard title="Likelihood vs Relevance" description="Each point represents a sector">
      <ResponsiveContainer width="100%" height={264}>
        <ScatterChart margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            type="number"
            dataKey="x"
            name="Likelihood"
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
            label={{ value: "Likelihood", position: "insideBottomRight", offset: -5, fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Relevance"
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
            label={{ value: "Relevance", angle: -90, position: "insideLeft", fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
          />
          <ZAxis type="number" dataKey="z" range={[40, 400]} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Scatter data={chartData} fill="#7c3aed" fillOpacity={0.8} />
        </ScatterChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
