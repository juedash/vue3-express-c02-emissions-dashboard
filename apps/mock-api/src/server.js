import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

app.use(cors());

const overview = {
  company_name: 'Acme Manufacturing Group',
  reporting_year: 2025,
  total_emissions_tco2e: 18420,
  emission_intensity_per_employee: 12.4,
  emission_intensity_per_revenue_million: 38.2,
  revenue_eur_million: 482.2,
  employees: 1485,
  data_quality_score: 0.82,
  last_updated_at: '2026-01-15T10:15:00Z'
};

const byScope = [
  { scope_code: 'scope_1', emissions_tco2e: 3520 },
  { scope_code: 'scope_2', emissions_tco2e: 2410 },
  { scope_code: 'scope_3', emissions_tco2e: 12490 }
];

const byCategory = [
  { category_code: 'purchased_goods', emissions_tco2e: 6620 },
  { category_code: 'logistics', emissions_tco2e: 2180 },
  { category_code: 'business_travel', emissions_tco2e: 920 },
  { category_code: 'commuting', emissions_tco2e: 760 },
  { category_code: 'electricity', emissions_tco2e: 2410 },
  { category_code: 'fuel_combustion', emissions_tco2e: 3520 },
  { category_code: 'waste', emissions_tco2e: 340 },
  { category_code: 'capital_goods', emissions_tco2e: 1670 }
];

const trend = [
  { month: '2025-01', emissions_tco2e: 1680 },
  { month: '2025-02', emissions_tco2e: 1540 },
  { month: '2025-03', emissions_tco2e: 1490 },
  { month: '2025-04', emissions_tco2e: 1580 },
  { month: '2025-05', emissions_tco2e: 1510 },
  { month: '2025-06', emissions_tco2e: 1470 },
  { month: '2025-07', emissions_tco2e: 1550 },
  { month: '2025-08', emissions_tco2e: 1600 },
  { month: '2025-09', emissions_tco2e: 1505 },
  { month: '2025-10', emissions_tco2e: 1475 },
  { month: '2025-11', emissions_tco2e: 1510 },
  { month: '2025-12', emissions_tco2e: 1510 }
];

const sites = [
  { site_id: 'de-muc-01', site_name: 'Munich HQ', country_code: 'DE', emissions_tco2e: 4760, employees: 410 },
  { site_id: 'pl-wro-01', site_name: 'Wroclaw Plant', country_code: 'PL', emissions_tco2e: 5920, employees: 530 },
  { site_id: 'es-bcn-01', site_name: 'Barcelona Office', country_code: 'ES', emissions_tco2e: 2310, employees: 215 },
  { site_id: 'us-atl-01', site_name: 'Atlanta Distribution', country_code: 'US', emissions_tco2e: 5430, employees: 330 }
];

// Simulate network latency (200–600ms)
app.use('/api', (_req, _res, next) => {
  setTimeout(next, 200 + Math.random() * 400);
});

app.get('/api/overview', (_req, res) => res.json(overview));
app.get('/api/emissions/by-scope', (_req, res) => res.json(byScope));
app.get('/api/emissions/by-category', (_req, res) => res.json(byCategory));
app.get('/api/emissions/trend', (_req, res) => res.json(trend));
app.get('/api/sites', (_req, res) => res.json(sites));

app.listen(port, () => {
  console.log(`Mock API listening on http://localhost:${port}`);
});
