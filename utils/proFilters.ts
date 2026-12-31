import { Pro, ServiceType, SortOption } from "../types";

export interface ProFilterParams {
  searchQuery: string;
  selectedService: ServiceType | null;
  sortBy: SortOption;
}

export function filterAndSortPros(
  pros: readonly Pro[],
  { searchQuery, selectedService, sortBy }: ProFilterParams
): Pro[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = pros.filter((pro) => {
    const matchesName =
      normalizedQuery.length === 0 ||
      pro.name.toLowerCase().includes(normalizedQuery);

    const matchesService =
      selectedService === null || pro.services.includes(selectedService);

    return matchesName && matchesService;
  });

  return [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      case "price_asc":
        return a.hourlyRate - b.hourlyRate;
      case "price_desc":
        return b.hourlyRate - a.hourlyRate;
    }
  });
}

export function getProById(pros: readonly Pro[], id: string): Pro | undefined {
  return pros.find((pro) => pro.id === id);
}
