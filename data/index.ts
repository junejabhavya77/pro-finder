import rawPros from "./pros.json";
import { Pro, ServiceType } from "../types";

const VALID_SERVICES: readonly ServiceType[] = [
  "photo",
  "video",
  "drone",
  "reels",
];

function isServiceType(value: string): value is ServiceType {
  return (VALID_SERVICES as readonly string[]).includes(value);
}

function toPortfolioTuple(
  urls: readonly string[]
): [string, string, string, string, string, string] {
  const [img1, img2, img3, img4, img5, img6] = urls;
  if (!img1 || !img2 || !img3 || !img4 || !img5 || !img6) {
    throw new Error("Each pro must have 6 portfolio images.");
  }
  return [img1, img2, img3, img4, img5, img6];
}

export const ALL_PROS: readonly Pro[] = rawPros.map((item) => ({
  id: item.id,
  name: item.name,
  city: item.city,
  bio: item.bio,
  services: item.services.filter(isServiceType),
  hourlyRate: item.hourlyRate,
  rating: item.rating,
  reviewCount: item.reviewCount,
  avatarUrl: item.avatarUrl,
  portfolio: toPortfolioTuple(item.portfolio),
}));

export interface FetchProsOptions {
  delayMs?: number;
  simulateError?: boolean;
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchPros(
  options: FetchProsOptions = {}
): Promise<Pro[]> {
  const { delayMs = 400, simulateError = false } = options;
  await wait(delayMs);

  if (simulateError) {
    throw new Error("Unable to load media professionals. Please try again.");
  }

  return [...ALL_PROS];
}

export async function fetchProById(
  id: string,
  options: FetchProsOptions = {}
): Promise<Pro | null> {
  const pros = await fetchPros(options);
  return pros.find((pro) => pro.id === id) ?? null;
}
