import { ref, onMounted } from "vue";
import type {
  OverviewDTO,
  ScopeDTO,
  CategoryDTO,
  TrendDTO,
  SiteDTO,
} from "../../types/dto";

type AsyncState<T> = {
  data: T;
  loading: boolean;
  error: string | null;
};

const createAsyncState = <T>(initialData: T) => {
  return ref<AsyncState<T>>({
    data: initialData,
    loading: false,
    error: null,
  });
}

export const useDashboard = () => {
  const overview = createAsyncState<OverviewDTO | null>(null);
  const byScope = createAsyncState<ScopeDTO[]>([]);
  const byCategory = createAsyncState<CategoryDTO[]>([]);
  const trend = createAsyncState<TrendDTO[]>([]);
  const sites = createAsyncState<SiteDTO[]>([]);

  const fetchSection = async <T>(
    state: { value: AsyncState<T> },
    path: string,
  ) => {
    state.value.loading = true;
    state.value.error = null;

    try {
      const res = await fetch(`/api/${path}`);

      if (!res.ok) {
        throw new Error(
          `Failed to fetch ${path}: ${res.status} ${res.statusText}`,
        );
      }

      state.value.data = (await res.json()) as T;
    } catch (e) {
      state.value.error = e instanceof Error ? e.message : "Unknown error";
    } finally {
      state.value.loading = false;
    }
  };

  const loadOverview = () => {
    return fetchSection(overview, "overview");
  };

  const loadByScope = () => {
    return fetchSection(byScope, "emissions/by-scope");
  };

  const loadByCategory = () => {
    return fetchSection(byCategory, "emissions/by-category");
  };

  const loadTrend = () => {
    return fetchSection(trend, "emissions/trend");
  };

  const loadSites = () => {
    return fetchSection(sites, "sites");
  };

  const loadAll = async () => {
    await Promise.allSettled([
      loadOverview(),
      loadByScope(),
      loadByCategory(),
      loadTrend(),
      loadSites(),
    ]);
  };

  onMounted(loadAll);

  return {
    overview,
    byScope,
    byCategory,
    trend,
    sites,
    loadOverview,
    loadByScope,
    loadByCategory,
    loadTrend,
    loadSites,
    reload: loadAll,
  };
}
