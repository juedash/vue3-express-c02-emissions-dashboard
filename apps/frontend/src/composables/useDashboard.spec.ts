import { describe, it, expect, vi } from "vitest";
import { useDashboard } from "./useDashboard";

describe("useDashboard - overview", () => {
  it("fetches overview data", async () => {
    const mockOverview = {
      company_name: "Acme Manufacturing Group",
      reporting_year: 2025,
      total_emissions_tco2e: 18420,
      emission_intensity_per_employee: 12.4,
      emission_intensity_per_revenue_million: 38.2,
      revenue_eur_million: 482.2,
      employees: 1485,
      data_quality_score: 0.82,
      last_updated_at: "2026-01-15T10:15:00Z",
    };

    const fetchMock = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockOverview),
      }),
    );

    vi.stubGlobal("fetch", fetchMock);

    const dashboard = useDashboard();

    await dashboard.loadOverview();

    expect(fetchMock).toHaveBeenCalledWith("/api/overview");
    expect(dashboard.overview.value.data).toEqual(mockOverview);
    expect(dashboard.overview.value.error).toBeNull();
    expect(dashboard.overview.value.loading).toBe(false);
  });
});
