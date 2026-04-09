import type {
  OverviewDTO,
  ScopeDTO,
  CategoryDTO,
  TrendDTO,
  SiteDTO,
} from "types/dto";

import type { Overview, Scope, Category, TrendPoint, Site } from "types/client";

const SCOPE_LABELS: Record<string, string> = {
  scope_1: "Scope 1",
  scope_2: "Scope 2",
  scope_3: "Scope 3",
};

const CATEGORY_LABELS: Record<string, string> = {
  purchased_goods: "Purchased Goods",
  logistics: "Logistics",
  business_travel: "Business Travel",
  commuting: "Employee Commuting",
  electricity: "Electricity",
  fuel_combustion: "Fuel Combustion",
  waste: "Waste",
  capital_goods: "Capital Goods",
};

const FLAGS: Record<string, string> = {
  DE: "🇩🇪",
  PL: "🇵🇱",
  ES: "🇪🇸",
  US: "🇺🇸",
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const mapOverview = (dto: OverviewDTO): Overview => {
  return {
    companyName: dto.company_name,
    year: dto.reporting_year,
    totalEmissions: dto.total_emissions_tco2e,
    intensityPerEmployee: dto.emission_intensity_per_employee,
    intensityPerRevenue: dto.emission_intensity_per_revenue_million,
    revenueMillions: dto.revenue_eur_million,
    employees: dto.employees,
    dataQuality: dto.data_quality_score,
    updatedAt: new Date(dto.last_updated_at),
  };
}

export const mapScopes = (dtos: ScopeDTO[]): Scope[] => {
  const total = dtos.reduce((s, d) => s + d.emissions_tco2e, 0);
  return dtos.map((dto) => ({
    code: dto.scope_code,
    label: SCOPE_LABELS[dto.scope_code] ?? dto.scope_code,
    emissions: dto.emissions_tco2e,
    pct: total > 0 ? (dto.emissions_tco2e / total) * 100 : 0,
  }));
}

export const mapCategories = (dtos: CategoryDTO[]): Category[] => {
  return dtos.map((dto) => ({
    code: dto.category_code,
    label: CATEGORY_LABELS[dto.category_code] ?? dto.category_code,
    emissions: dto.emissions_tco2e,
  }));
}

export const mapTrend = (dtos: TrendDTO[]): TrendPoint[] => {
  return dtos.map((dto) => ({
    month: MONTHS[parseInt(dto.month.split("-")[1]) - 1],
    emissions: dto.emissions_tco2e,
  }));
}

export const mapSites = (dtos: SiteDTO[]): Site[] => {
  const total = dtos.reduce((s, d) => s + d.emissions_tco2e, 0);
  return dtos.map((dto) => ({
    id: dto.site_id,
    name: dto.site_name,
    countryCode: dto.country_code,
    flag: FLAGS[dto.country_code],
    emissions: dto.emissions_tco2e,
    employees: dto.employees,
    intensityPerHead: (dto.emissions_tco2e / dto.employees).toFixed(1),
    sharePct: total > 0 ? ((dto.emissions_tco2e / total) * 100).toFixed(1) : "0",
  }));
}
