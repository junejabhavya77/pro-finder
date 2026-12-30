export type ServiceType = "photo" | "video" | "drone" | "reels";

export type SortOption = "rating" | "price_asc" | "price_desc";

export interface Pro {
  id: string;
  name: string;
  city: string;
  bio: string;
  services: ServiceType[];
  hourlyRate: number;
  rating: number;
  reviewCount: number;
  avatarUrl: string;
  portfolio: [string, string, string, string, string, string];
}

export type EventType =
  | "wedding"
  | "birthday"
  | "corporate"
  | "product_shoot"
  | "other";

export interface BookingRequestInput {
  proId: string;
  eventType: EventType;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  hours: number; // 1 to 12
  address: string;
  notes?: string;
}

export interface BookingConfirmation extends BookingRequestInput {
  requestId: string;
  proName: string;
  estimatedTotal: number;
  submittedAt: string;
}

export type BookingFormErrors = Partial<
  Record<keyof Omit<BookingRequestInput, "proId">, string>
>;
