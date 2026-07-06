import type {
  DashboardFilters,
  DashboardResponse,
  StatsResponse,
  ChartsResponse,
  ChartGroupBy,
} from "@/types/dashboard";

const BASE_URL =
  typeof window !== "undefined" ? "" : process.env.NEXT_PUBLIC_BASE_URL ?? "";

function buildQueryString(params: Record<string, string | number | undefined>): string {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "" && value !== null) {
      qs.set(key, String(value));
    }
  }
  const str = qs.toString();
  return str ? `?${str}` : "";
}

export async function fetchDashboard(
  filters: DashboardFilters = {}
): Promise<DashboardResponse> {
  const qs = buildQueryString(filters as Record<string, string | number | undefined>);
  const res = await fetch(`${BASE_URL}/api/dashboard${qs}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch dashboard data: ${res.status}`);
  }

  return res.json() as Promise<DashboardResponse>;
}

export async function fetchStats(): Promise<StatsResponse> {
  const res = await fetch(`${BASE_URL}/api/dashboard/stats`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch stats: ${res.status}`);
  }

  return res.json() as Promise<StatsResponse>;
}

export async function fetchCharts(
  groupBy: ChartGroupBy = "sector"
): Promise<ChartsResponse> {
  const res = await fetch(`${BASE_URL}/api/dashboard/charts?group_by=${groupBy}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch chart data: ${res.status}`);
  }

  return res.json() as Promise<ChartsResponse>;
}
