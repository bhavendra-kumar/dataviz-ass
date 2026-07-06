

export interface DataRecord {
  _id: string;
  end_year: string | number;
  intensity: number;
  sector: string;
  topic: string;
  insight: string;
  url: string;
  region: string;
  start_year: string | number;
  impact: string;
  added: string;
  published: string;
  country: string;
  relevance: number;
  pestle: string;
  source: string;
  title: string;
  likelihood: number;
  city: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface DashboardResponse {
  success: boolean;
  data: DataRecord[];
  pagination: PaginationMeta;
}

export interface StatsData {
  totalRecords: number;
  avgIntensity: number;
  avgLikelihood: number;
  avgRelevance: number;
  totalCountries: number;
  totalTopics: number;
  totalRegions: number;
  totalSources: number;
  totalSectors: number;
}

export interface StatsResponse {
  success: boolean;
  data: StatsData;
}

export type ChartGroupBy =
  | "sector"
  | "region"
  | "country"
  | "topic"
  | "source"
  | "pestle"
  | "end_year";

export interface ChartDataPoint {
  sector?: string;
  region?: string;
  country?: string;
  topic?: string;
  source?: string;
  pestle?: string;
  end_year?: string | number;
  value: number;
  avgIntensity: number;
  avgLikelihood: number;
  avgRelevance: number;
  count: number;

  [key: string]: string | number | undefined;
}

export interface ChartsResponse {
  success: boolean;
  data: ChartDataPoint[];
}

export interface DashboardFilters {
  country?: string;
  region?: string;
  topic?: string;
  sector?: string;
  source?: string;
  pestle?: string;
  city?: string;
  end_year?: string;
  start_year?: string;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: "asc" | "desc";
}

export type SortOrder = "asc" | "desc";

export interface SortConfig {
  sortBy: string;
  order: SortOrder;
}
