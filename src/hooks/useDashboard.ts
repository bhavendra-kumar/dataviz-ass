"use client";
import { useState, useEffect, useCallback } from "react";
import { fetchDashboard } from "@/services/api";
import type {
  DataRecord,
  DashboardFilters,
  PaginationMeta,
  SortConfig,
} from "@/types/dashboard";

interface UseDashboardReturn {
  data: DataRecord[];
  pagination: PaginationMeta | null;
  loading: boolean;
  error: string | null;
  filters: DashboardFilters;
  sort: SortConfig;
  setFilters: (filters: Partial<DashboardFilters>) => void;
  setPage: (page: number) => void;
  setSort: (sort: SortConfig) => void;
  refresh: () => void;
}

export function useDashboard(initialFilters: DashboardFilters = {}): UseDashboardReturn {
  const [data, setData] = useState<DataRecord[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFiltersState] = useState<DashboardFilters>({
    page: 1,
    limit: 20,
    ...initialFilters,
  });
  const [sort, setSortState] = useState<SortConfig>({
    sortBy: "createdAt",
    order: "desc",
  });

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchDashboard({
        ...filters,
        sortBy: sort.sortBy,
        order: sort.order,
      });
      setData(response.data);
      setPagination(response.pagination);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [filters, sort]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData();
  }, [fetchData]);

  const setFilters = useCallback((newFilters: Partial<DashboardFilters>) => {
    setFiltersState((prev) => ({ ...prev, ...newFilters, page: 1 }));
  }, []);

  const setPage = useCallback((page: number) => {
    setFiltersState((prev) => ({ ...prev, page }));
  }, []);

  const setSort = useCallback((newSort: SortConfig) => {
    setSortState(newSort);
    setFiltersState((prev) => ({ ...prev, page: 1 }));
  }, []);

  return {
    data,
    pagination,
    loading,
    error,
    filters,
    sort,
    setFilters,
    setPage,
    setSort,
    refresh: fetchData,
  };
}
