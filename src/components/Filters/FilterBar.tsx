"use client";
import { useState, useMemo } from "react";
import { X, SlidersHorizontal } from "lucide-react";
import { FilterSelect } from "./FilterSelect";
import type { DashboardFilters, DataRecord } from "@/types/dashboard";

interface FilterBarProps {
  records: DataRecord[];
  filters: DashboardFilters;
  onFilterChange: (filters: Partial<DashboardFilters>) => void;
}

function unique(arr: string[]): string[] {
  return Array.from(new Set(arr.filter(Boolean))).sort();
}

export function FilterBar({ records, filters, onFilterChange }: FilterBarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const options = useMemo(() => ({
    country: unique(records.map((r) => r.country)),
    region: unique(records.map((r) => r.region)),
    topic: unique(records.map((r) => r.topic)),
    sector: unique(records.map((r) => r.sector)),
    source: unique(records.map((r) => r.source)),
    pestle: unique(records.map((r) => r.pestle)),
    city: unique(records.map((r) => r.city)),
  }), [records]);

  const activeFiltersCount = [
    filters.country,
    filters.region,
    filters.topic,
    filters.sector,
    filters.source,
    filters.pestle,
    filters.city,
    filters.end_year,
  ].filter(Boolean).length;

  const resetFilters = () => {
    onFilterChange({
      country: undefined,
      region: undefined,
      topic: undefined,
      sector: undefined,
      source: undefined,
      pestle: undefined,
      city: undefined,
      end_year: undefined,
    });
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-card/60 p-4 backdrop-blur-sm">
      
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm font-medium text-foreground"
          aria-expanded={isExpanded}
          aria-controls="filter-bar-content"
        >
          <SlidersHorizontal className="h-4 w-4 text-violet-400" />
          Filters
          {activeFiltersCount > 0 && (
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-violet-600 px-1.5 text-xs font-semibold text-white">
              {activeFiltersCount}
            </span>
          )}
        </button>
        {activeFiltersCount > 0 && (
          <button
            onClick={resetFilters}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Clear all filters"
          >
            <X className="h-3 w-3" />
            Clear all
          </button>
        )}
      </div>

      <div
        id="filter-bar-content"
        className={`grid gap-3 transition-all duration-300 ${
          isExpanded
            ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 opacity-100 max-h-[800px]"
            : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 opacity-100 max-h-[800px]"
        }`}
      >
        <FilterSelect
          id="filter-country"
          label="Country"
          value={filters.country ?? ""}
          options={options.country}
          onChange={(v) => onFilterChange({ country: v || undefined })}
        />
        <FilterSelect
          id="filter-region"
          label="Region"
          value={filters.region ?? ""}
          options={options.region}
          onChange={(v) => onFilterChange({ region: v || undefined })}
        />
        <FilterSelect
          id="filter-topic"
          label="Topic"
          value={filters.topic ?? ""}
          options={options.topic}
          onChange={(v) => onFilterChange({ topic: v || undefined })}
        />
        <FilterSelect
          id="filter-sector"
          label="Sector"
          value={filters.sector ?? ""}
          options={options.sector}
          onChange={(v) => onFilterChange({ sector: v || undefined })}
        />
        <FilterSelect
          id="filter-source"
          label="Source"
          value={filters.source ?? ""}
          options={options.source}
          onChange={(v) => onFilterChange({ source: v || undefined })}
        />
        <FilterSelect
          id="filter-pestle"
          label="PESTLE"
          value={filters.pestle ?? ""}
          options={options.pestle}
          onChange={(v) => onFilterChange({ pestle: v || undefined })}
        />
        <FilterSelect
          id="filter-city"
          label="City"
          value={filters.city ?? ""}
          options={options.city}
          onChange={(v) => onFilterChange({ city: v || undefined })}
        />
      </div>
    </div>
  );
}
