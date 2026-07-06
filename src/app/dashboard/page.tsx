"use client";
import { useState, useCallback } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { StatsSection } from "@/components/dashboard/StatsSection";
import { ChartsSection } from "@/components/dashboard/ChartsSection";
import { FilterBar } from "@/components/Filters/FilterBar";
import { DataTable } from "@/components/Table/DataTable";
import { useDashboard } from "@/hooks/useDashboard";

export default function DashboardPage() {
  const [search, setSearch] = useState("");

  const {
    data,
    pagination,
    loading,
    filters,
    sort,
    setFilters,
    setPage,
    setSort,
  } = useDashboard({ limit: 20 });

  const handleSearch = useCallback(
    (value: string) => {
      setSearch(value);
      setFilters({ search: value || undefined });
    },
    [setFilters]
  );

  return (
    <DashboardShell onSearch={handleSearch} searchValue={search}>
      <div className="space-y-6 pb-8">
        
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Analytics Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Real-time insights across all data sources
          </p>
        </div>

        <section aria-label="Key statistics">
          <StatsSection />
        </section>

        <section aria-label="Data filters">
          <FilterBar
            records={data}
            filters={filters}
            onFilterChange={setFilters}
          />
        </section>

        <section aria-label="Analytics charts">
          <ChartsSection />
        </section>

        <section id="analytics" aria-label="Data table">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Data Explorer
          </h2>
          <DataTable
            data={data}
            pagination={pagination}
            loading={loading}
            sort={sort}
            onPageChange={setPage}
            onSortChange={setSort}
          />
        </section>
      </div>
    </DashboardShell>
  );
}
