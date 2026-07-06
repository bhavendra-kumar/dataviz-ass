"use client";
import { Treemap, ResponsiveContainer, Tooltip } from "recharts";
import { useCharts } from "@/hooks/useCharts";
import { ChartCard } from "./ChartCard";
import { ChartSkeleton } from "./ChartSkeleton";

const COLORS = [
  "#7c3aed", "#a855f7", "#c084fc", "#6366f1",
  "#818cf8", "#4f46e5", "#8b5cf6", "#9333ea",
];

interface TreemapContentProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  name?: string;
  index?: number;
  value?: number;
}

function CustomContent({ x = 0, y = 0, width = 0, height = 0, name = "", index = 0 }: TreemapContentProps) {
  const color = COLORS[index % COLORS.length];
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={color}
        fillOpacity={0.85}
        stroke="rgba(0,0,0,0.2)"
        strokeWidth={1}
        rx={4}
      />
      {width > 50 && height > 24 && (
        <text
          x={x + width / 2}
          y={y + height / 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="white"
          fontSize={Math.min(11, width / 8)}
          fontWeight={500}
        >
          {name.slice(0, Math.floor(width / 7))}
        </text>
      )}
    </g>
  );
}

export function TopicTreemap() {
  const { data, loading, error } = useCharts("topic");

  if (loading) return <ChartSkeleton title="Topic Breakdown" />;

  if (error || !data.length)
    return (
      <ChartCard title="Topic Breakdown" description="Treemap of record count by topic">
        <div className="flex h-64 items-center justify-center text-muted-foreground text-sm">
          {error ?? "No data available"}
        </div>
      </ChartCard>
    );

  const chartData = data.slice(0, 20).map((d) => ({
    name: String(d.topic ?? "—"),
    size: d.count,
  }));

  return (
    <ChartCard title="Topic Breakdown" description="Treemap of record count by topic">
      <ResponsiveContainer width="100%" height={264}>
        <Treemap
          data={chartData}
          dataKey="size"
          content={<CustomContent />}
        >
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
        </Treemap>
      </ResponsiveContainer>
    </ChartCard>
  );
}
