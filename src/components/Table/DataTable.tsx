"use client";
import React from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import { ExportButton } from "./ExportButton";
import { TableSkeleton } from "./TableSkeleton";
import { cn } from "@/lib/utils";
import { truncate, display } from "@/utils/format";
import type { DataRecord, PaginationMeta, SortConfig } from "@/types/dashboard";

interface Column {
  key: keyof DataRecord;
  label: string;
  sortable?: boolean;
  className?: string;
}

const COLUMNS: Column[] = [
  { key: "title", label: "Title", sortable: true, className: "min-w-[200px]" },
  { key: "country", label: "Country", sortable: true },
  { key: "region", label: "Region", sortable: true },
  { key: "sector", label: "Sector", sortable: true },
  { key: "topic", label: "Topic", sortable: true },
  { key: "intensity", label: "Intensity", sortable: true },
  { key: "likelihood", label: "Likelihood", sortable: true },
  { key: "relevance", label: "Relevance", sortable: true },
  { key: "source", label: "Source", sortable: true },
];

interface DataTableProps {
  data: DataRecord[];
  pagination: PaginationMeta | null;
  loading: boolean;
  sort: SortConfig;
  onPageChange: (page: number) => void;
  onSortChange: (sort: SortConfig) => void;
}

function SortIcon({ column, sort }: { column: string; sort: SortConfig }) {
  if (sort.sortBy !== column) return <ChevronsUpDown className="h-3 w-3 opacity-40" />;
  return sort.order === "asc"
    ? <ChevronUp className="h-3 w-3 text-violet-400" />
    : <ChevronDown className="h-3 w-3 text-violet-400" />;
}

function MetricBadge({ value, max = 10 }: { value: number; max?: number }) {
  const pct = Math.min(100, (value / max) * 100);
  const color =
    pct > 70 ? "bg-red-500" : pct > 40 ? "bg-amber-500" : "bg-emerald-500";
  return (
    <div className="flex items-center gap-2">
      <span className="tabular-nums text-sm">{value}</span>
      <div className="h-1.5 w-12 rounded-full bg-muted overflow-hidden">
        <div
          className={cn("h-full rounded-full", color)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function DataTable({
  data,
  pagination,
  loading,
  sort,
  onPageChange,
  onSortChange,
}: DataTableProps) {
  if (loading) return <TableSkeleton rows={10} />;

  const handleSort = (key: keyof DataRecord) => {
    if (sort.sortBy === String(key)) {
      onSortChange({ sortBy: String(key), order: sort.order === "asc" ? "desc" : "asc" });
    } else {
      onSortChange({ sortBy: String(key), order: "desc" });
    }
  };

  const isEmpty = !data.length;

  return (
    <div className="flex flex-col gap-3">
      
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {pagination
            ? `Showing ${Math.min((pagination.page - 1) * pagination.limit + 1, pagination.total)}–${Math.min(pagination.page * pagination.limit, pagination.total)} of ${pagination.total.toLocaleString()} records`
            : `${data.length} records`}
        </p>
        <ExportButton records={data} />
      </div>

      <div className="rounded-2xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm" role="grid">
            <thead>
              <tr className="border-b border-white/10 bg-muted/30">
                {COLUMNS.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className={cn(
                      "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground",
                      col.sortable && "cursor-pointer select-none hover:text-foreground transition-colors",
                      col.className
                    )}
                    onClick={() => col.sortable && handleSort(col.key)}
                    aria-sort={
                      sort.sortBy === col.key
                        ? sort.order === "asc"
                          ? "ascending"
                          : "descending"
                        : "none"
                    }
                  >
                    <span className="flex items-center gap-1">
                      {col.label}
                      {col.sortable && (
                        <SortIcon column={String(col.key)} sort={sort} />
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isEmpty ? (
                <tr>
                  <td
                    colSpan={COLUMNS.length}
                    className="px-4 py-16 text-center text-muted-foreground"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className="text-4xl opacity-30">🔍</div>
                      <p className="font-medium">No records found</p>
                      <p className="text-xs">Try adjusting your filters or search term</p>
                    </div>
                  </td>
                </tr>
              ) : (
                data.map((record, i) => (
                  <tr
                    key={record._id ?? i}
                    className="border-b border-white/5 transition-colors hover:bg-muted/20"
                  >
                    <td className="px-4 py-3 max-w-[280px]">
                      <p className="font-medium text-foreground leading-snug">
                        {truncate(record.title, 60)}
                      </p>
                      {record.insight && (
                        <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                          {record.insight}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {display(record.country)}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {display(record.region)}
                    </td>
                    <td className="px-4 py-3">
                      {record.sector ? (
                        <span className="inline-flex items-center rounded-full bg-violet-600/15 px-2 py-0.5 text-xs font-medium text-violet-400">
                          {record.sector}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {display(record.topic)}
                    </td>
                    <td className="px-4 py-3">
                      <MetricBadge value={record.intensity} />
                    </td>
                    <td className="px-4 py-3">
                      <MetricBadge value={record.likelihood} />
                    </td>
                    <td className="px-4 py-3">
                      <MetricBadge value={record.relevance} />
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                      {display(record.source)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Page {pagination.page} of {pagination.totalPages}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onPageChange(pagination.page - 1)}
              disabled={pagination.page <= 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
              const half = 2;
              let start = Math.max(1, pagination.page - half);
              const end = Math.min(pagination.totalPages, start + 4);
              if (end - start < 4) start = Math.max(1, end - 4);
              return start + i;
            })
              .filter((p) => p <= pagination.totalPages)
              .map((p) => (
                <button
                  key={p}
                  onClick={() => onPageChange(p)}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg text-xs font-medium transition-colors",
                    p === pagination.page
                      ? "bg-violet-600 text-white"
                      : "border border-border text-muted-foreground hover:bg-muted"
                  )}
                  aria-label={`Go to page ${p}`}
                  aria-current={p === pagination.page ? "page" : undefined}
                >
                  {p}
                </button>
              ))}
            <button
              onClick={() => onPageChange(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
