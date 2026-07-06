export function StatCardSkeleton() {
  return (
    <div className="rounded-2xl border border-white/10 bg-card/60 p-5 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-3">
          <div className="h-3 w-24 rounded bg-muted" />
          <div className="h-7 w-16 rounded bg-muted" />
          <div className="h-2.5 w-32 rounded bg-muted" />
        </div>
        <div className="h-10 w-10 rounded-xl bg-muted" />
      </div>
    </div>
  );
}
