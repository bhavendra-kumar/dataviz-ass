"use client";
import { useState, useEffect } from "react";
import { fetchStats } from "@/services/api";
import type { StatsData } from "@/types/dashboard";

interface UseStatsReturn {
  data: StatsData | null;
  loading: boolean;
  error: string | null;
}

export function useStats(): UseStatsReturn {
  const [data, setData] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    setError(null);

    fetchStats()
      .then((res) => {
        if (!cancelled) {
          setData(res.data);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load stats");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error };
}
