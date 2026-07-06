export function TableSkeleton({ rows = 10 }: { rows?: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-card/60 overflow-hidden animate-pulse">
      
      <div className="border-b border-white/10 px-4 py-3 grid grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-3 rounded bg-muted" />
        ))}
      </div>
      
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="border-b border-white/5 px-4 py-3.5 grid grid-cols-6 gap-4"
        >
          {Array.from({ length: 6 }).map((_, j) => (
            <div
              key={j}
              className="h-3 rounded bg-muted"
              style={{ width: `${60 + ((i * 7 + j * 13) % 40)}%` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
