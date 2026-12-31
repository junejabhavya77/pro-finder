import { EventType, ServiceType, SortOption } from "../types";

export const COLORS = {
  background: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceMuted: "#F1F5F9",
  primary: "#2563EB",
  primaryLight: "#DBEAFE",
  textPrimary: "#0F172A",
  textSecondary: "#475569",
  textMuted: "#64748B",
  textOnPrimary: "#FFFFFF",
  border: "#E2E8F0",
  error: "#DC2626",
  errorLight: "#FEE2E2",
  success: "#16A34A",
  successLight: "#DCFCE7",
  ratingStar: "#F59E0B",
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const RADIUS = {
  sm: 6,
  md: 10,
  lg: 14,
  full: 999,
} as const;

export const FONT_SIZE = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 26,
} as const;

export const TOUCH_TARGET = {
  minHeight: 48,
  minWidth: 48,
} as const;

export const SERVICE_LABELS: Record<ServiceType, string> = {
  photo: "Photo",
  video: "Video",
  drone: "Drone",
  reels: "Reels",
};

export const SORT_LABELS: Record<SortOption, string> = {
  rating: "Top Rated",
  price_asc: "Price: Low to High",
  price_desc: "Price: High to Low",
};

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  wedding: "Wedding",
  birthday: "Birthday",
  corporate: "Corporate",
  product_shoot: "Product Shoot",
  other: "Other",
};
