"use client";
import { useState, useEffect, useCallback } from "react";
import { fetchCharts } from "@/services/api";
import type { ChartDataPoint, ChartGroupBy } from "@/types/dashboard";

interface UseChartsReturn {
  data: ChartDataPoint[];
  loading: boolean;
  error: string | null;
  refetch: (groupBy: ChartGroupBy) => void;
}

export function useCharts(groupBy: ChartGroupBy): UseChartsReturn {
  const [data, setData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (group: ChartGroupBy) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchCharts(group);
      setData(response.data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load chart data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchData(groupBy);
  }, [fetchData, groupBy]);

  return { data, loading, error, refetch: fetchData };
}
