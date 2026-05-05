import type { Car } from "@/lib/car";

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api").replace(/\/$/, "");

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    ...init,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = (await res.json()) as { message?: string };
      if (body?.message) message = body.message;
    } catch {
      // ignore parse errors and keep fallback
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export type CarQuery = {
  q?: string;
  minPrice?: number;
  maxPrice?: number;
  model?: string;
  color?: string;
  location?: string;
  sort?: "latest" | "price-asc" | "price-desc" | "popular";
  status?: "active" | "sold" | "pending" | "all";
};

export function getCars(query: CarQuery = {}) {
  const search = new URLSearchParams();
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== "" && v !== "all") search.set(k, String(v));
  });
  return request<{ items: Car[]; filters: { models: string[]; colors: string[]; locations: string[] } }>(
    `/cars${search.toString() ? `?${search.toString()}` : ""}`
  );
}

export function getCar(id: string) {
  return request<Car>(`/cars/${id}`);
}

export function login(identifier: string, password: string) {
  return request<{ token: string; user: Record<string, unknown> }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ identifier, password }),
  });
}

export function register(payload: {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: "buyer" | "seller";
}) {
  return request<{ token: string; user: Record<string, unknown> }>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function forgotPassword(email: string) {
  return request<{ message: string }>("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export function getProfile() {
  return request<{ name: string; email: string; phone: string; location: string; bio: string; avatar: string }>(
    "/me/profile"
  );
}

export function updateProfile(payload: Partial<{ name: string; email: string; phone: string; location: string; bio: string }>) {
  return request<{ name: string; email: string; phone: string; location: string; bio: string; avatar: string }>(
    "/me/profile",
    { method: "PATCH", body: JSON.stringify(payload) }
  );
}

export function getMyListings() {
  return request<{ items: Car[]; analytics: { totalViews: number; activeCount: number; inquiries: number } }>(
    "/me/listings"
  );
}

export function createListing(payload: Record<string, unknown>) {
  return request<Car>("/me/listings", { method: "POST", body: JSON.stringify(payload) });
}

export function markSold(id: string) {
  return request<Car>(`/me/listings/${id}/sold`, { method: "PATCH" });
}

export function deleteListing(id: string) {
  return request<void>(`/me/listings/${id}`, { method: "DELETE" });
}

export function buyCar(id: string, payload: Record<string, unknown>) {
  return request<{ message: string; carId: string }>(`/cars/${id}/buy`, { 
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getMyPurchases() {
  return request<{ items: Car[] }>("/me/purchases");
}

export function getFavorites() {
  return request<{ ids: string[]; items: Car[] }>("/me/favorites");
}

export function toggleFavorite(id: string) {
  return request<{ ids: string[] }>(`/me/favorites/${id}/toggle`, { method: "POST" });
}
