export function ChartSkeleton({ title }: { title?: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-card/60 p-5 animate-pulse">
      {title && <div className="mb-4 h-4 w-32 rounded bg-muted" />}
      <div className="h-64 w-full rounded-xl bg-muted" />
    </div>
  );
}
