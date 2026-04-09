import type {
  Overview,
  ScopeEmission,
  CategoryEmission,
  TrendPoint,
  Site,
} from "@/types/client";

export interface DashboardData {
  overview: Overview | null;
  byScope: ScopeEmission[];
  byCategory: CategoryEmission[];
  trend: TrendPoint[];
  sites: Site[];
}
