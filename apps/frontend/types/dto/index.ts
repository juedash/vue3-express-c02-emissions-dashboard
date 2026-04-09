export interface OverviewDTO {
  company_name: string;
  reporting_year: number;
  total_emissions_tco2e: number;
  emission_intensity_per_employee: number;
  emission_intensity_per_revenue_million: number;
  revenue_eur_million: number;
  employees: number;
  data_quality_score: number;
  last_updated_at: string;
}

export interface ScopeDTO {
  scope_code: string;
  emissions_tco2e: number;
}

export interface CategoryDTO {
  category_code: string;
  emissions_tco2e: number;
}

export interface TrendDTO {
  month: string;
  emissions_tco2e: number;
}

export interface SiteDTO {
  site_id: string;
  site_name: string;
  country_code: string;
  emissions_tco2e: number;
  employees: number;
}

export interface DashboardData {
  overview: OverviewDTO | null;
  byScope: ScopeDTO[];
  byCategory: CategoryDTO[];
  trend: TrendDTO[];
  sites: SiteDTO[];
}
