import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchPros, FetchProsOptions } from "../data";
import { Pro, ServiceType, SortOption } from "../types";
import { filterAndSortPros } from "../utils/proFilters";

export interface UseProsResult {
  pros: Pro[];
  totalCount: number;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedService: ServiceType | null;
  setSelectedService: (service: ServiceType | null) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  reload: (overrideOptions?: FetchProsOptions) => Promise<void>;
  resetFilters: () => void;
}

export function usePros(initialOptions?: FetchProsOptions): UseProsResult {
  const [allPros, setAllPros] = useState<Pro[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedService, setSelectedService] = useState<ServiceType | null>(
    null
  );
  const [sortBy, setSortBy] = useState<SortOption>("rating");

  const defaultDelayMs = initialOptions?.delayMs;
  const defaultSimulateError = initialOptions?.simulateError;

  const loadPros = useCallback(
    async (overrideOptions?: FetchProsOptions) => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await fetchPros({
          delayMs: overrideOptions?.delayMs ?? defaultDelayMs,
          simulateError: overrideOptions?.simulateError ?? defaultSimulateError,
        });
        setAllPros(result);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Something went wrong while loading pros.";
        setError(message);
        setAllPros([]);
      } finally {
        setIsLoading(false);
      }
    },
    [defaultDelayMs, defaultSimulateError]
  );

  useEffect(() => {
    let isMounted = true;

    const runInitialLoad = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await fetchPros({
          delayMs: defaultDelayMs,
          simulateError: defaultSimulateError,
        });
        if (isMounted) {
          setAllPros(result);
        }
      } catch (err) {
        if (isMounted) {
          const message =
            err instanceof Error
              ? err.message
              : "Something went wrong while loading pros.";
          setError(message);
          setAllPros([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void runInitialLoad();

    return () => {
      isMounted = false;
    };
  }, [defaultDelayMs, defaultSimulateError]);

  const pros = useMemo(
    () =>
      filterAndSortPros(allPros, {
        searchQuery,
        selectedService,
        sortBy,
      }),
    [allPros, searchQuery, selectedService, sortBy]
  );

  const resetFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedService(null);
    setSortBy("rating");
  }, []);

  return {
    pros,
    totalCount: allPros.length,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    selectedService,
    setSelectedService,
    sortBy,
    setSortBy,
    reload: loadPros,
    resetFilters,
  };
}
