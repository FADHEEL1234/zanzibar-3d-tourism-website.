import type { DestinationId } from "../contexts/LanguageContext";

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type { DestinationId };

export interface BookingRecord {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  destination: DestinationId;
  date: string;
  guests: number;
  packageName?: string;
  days?: number;
  activities?: string[];
  totalUsd: number;
  language: string;
  status: BookingStatus;
  notes?: string;
  demo?: boolean;
}

export interface SubscriberRecord {
  id: string;
  email: string;
  createdAt: string;
  language: string;
  demo?: boolean;
}

export const DEST_PRICES_USD: Record<DestinationId, number> = {
  nungwi: 120,
  kendwa: 110,
  paje: 95,
  stonetown: 75,
  jozani: 55,
  prison: 65,
};

export const DEST_LABELS: Record<DestinationId, string> = {
  nungwi: "Nungwi Beach",
  kendwa: "Kendwa Beach",
  paje: "Paje Lagoon",
  stonetown: "Stone Town",
  jozani: "Jozani Forest",
  prison: "Prison Island",
};

const BOOKINGS_KEY = "zanzibar3d_admin_bookings";
const SUBSCRIBERS_KEY = "zanzibar3d_admin_subscribers";
const PASSWORD_KEY = "zanzibar3d_admin_password";
const SESSION_KEY = "zanzibar3d_admin_session";
const DEFAULT_PASSWORD = "zanzibar2026";
const CHANGE_EVENT = "z3d-store-change";

function readJson<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
  } catch {
    // Storage can be unavailable or full; keep the UI usable in either case.
  }
}

function makeId(): string {
  return `ZB-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
}

export function initStore(): void {
  try {
    if (localStorage.getItem(BOOKINGS_KEY) === null && localStorage.getItem(SUBSCRIBERS_KEY) === null) {
      resetDemoData();
    }
  } catch {
    // Ignore storage access errors in privacy-restricted browsers.
  }
}

export function getBookings(): BookingRecord[] {
  return readJson<BookingRecord[]>(BOOKINGS_KEY, []);
}

export type NewBooking = Omit<BookingRecord, "id" | "createdAt" | "status" | "demo"> & { status?: BookingStatus };

export function addBooking(data: NewBooking): BookingRecord {
  const booking: BookingRecord = { ...data, id: makeId(), createdAt: new Date().toISOString(), status: data.status ?? "pending" };
  writeJson(BOOKINGS_KEY, [booking, ...getBookings()]);
  return booking;
}

export function updateBooking(id: string, patch: Partial<BookingRecord>): void {
  writeJson(BOOKINGS_KEY, getBookings().map((booking) => booking.id === id ? { ...booking, ...patch, id: booking.id } : booking));
}

export function deleteBooking(id: string): void {
  writeJson(BOOKINGS_KEY, getBookings().filter((booking) => booking.id !== id));
}

export function getSubscribers(): SubscriberRecord[] {
  return readJson<SubscriberRecord[]>(SUBSCRIBERS_KEY, []);
}

export function addSubscriber(email: string, lang: string): SubscriberRecord | null {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = getSubscribers().find((subscriber) => subscriber.email.toLowerCase() === normalizedEmail);
  if (existing) return existing;
  const subscriber: SubscriberRecord = { id: makeId(), email: normalizedEmail, createdAt: new Date().toISOString(), language: lang };
  writeJson(SUBSCRIBERS_KEY, [subscriber, ...getSubscribers()]);
  return subscriber;
}

export function deleteSubscriber(id: string): void {
  writeJson(SUBSCRIBERS_KEY, getSubscribers().filter((subscriber) => subscriber.id !== id));
}

export function clearDemoData(): void {
  writeJson(BOOKINGS_KEY, getBookings().filter((booking) => !booking.demo));
  writeJson(SUBSCRIBERS_KEY, getSubscribers().filter((subscriber) => !subscriber.demo));
}

export function resetDemoData(): void {
  const names = ["Amina Hassan", "James Mwangi", "Sofia Rossi", "Luca Weber", "Fatima Noor", "Daniel Smith", "Grace Mushi", "Hugo Martin", "Elena Garcia", "Yusuf Ali"];
  const destinations: DestinationId[] = ["nungwi", "kendwa", "paje", "stonetown", "jozani", "prison", "nungwi", "paje", "kendwa", "stonetown"];
  const statuses: BookingStatus[] = ["pending", "confirmed", "completed", "cancelled", "confirmed", "pending", "completed", "confirmed", "pending", "completed"];
  const languages = ["sw", "en", "it", "de", "ar", "en", "sw", "fr", "es", "ar"];
  const phones = ["255712345001", "254712345002", "393331234503", "491511234504", "201001234505", "12025550106", "255712345007", "33612345008", "34612345009", "971501234510"];
  const now = new Date();
  const bookings = names.map((fullName, index): BookingRecord => {
    const created = new Date(now);
    created.setDate(1);
    created.setMonth(created.getMonth() - Math.floor(index * 3 / 10));
    created.setDate(Math.min(28, 2 + index * 3));
    const travel = new Date(created);
    travel.setDate(travel.getDate() + 20 + index);
    const destination = destinations[index];
    const guests = index % 4 + 1;
    return {
      id: `ZB-DEMO${String(index + 1).padStart(4, "0")}`,
      createdAt: created.toISOString(),
      fullName,
      email: `${fullName.toLowerCase().replace(/ /g, ".")}@example.com`,
      phone: phones[index],
      destination,
      date: travel.toISOString().slice(0, 10),
      guests,
      packageName: index % 2 ? "Island Explorer" : "Zanzibar Escape",
      days: index % 5 + 3,
      activities: index % 2 ? ["Stone Town walk", "Spice farm"] : ["Snorkeling", "Sunset dhow cruise"],
      totalUsd: DEST_PRICES_USD[destination] * guests,
      language: languages[index],
      status: statuses[index],
      notes: "",
      demo: true,
    };
  });
  const subscribers: SubscriberRecord[] = ["amina@example.com", "james@example.com", "sofia@example.com", "fatima@example.com"].map((email, index) => ({
    id: `ZB-SUBDEMO${index + 1}`,
    email,
    createdAt: new Date(now.getTime() - index * 86400000 * 12).toISOString(),
    language: ["sw", "en", "it", "ar"][index],
    demo: true,
  }));
  writeJson(BOOKINGS_KEY, bookings);
  writeJson(SUBSCRIBERS_KEY, subscribers);
}

export function clearAllData(): void {
  try {
    localStorage.removeItem(BOOKINGS_KEY);
    localStorage.removeItem(SUBSCRIBERS_KEY);
  } catch {
    // Ignore unavailable storage.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

export function subscribeStore(callback: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function downloadCsv(filename: string, rows: Array<Record<string, string | number | boolean | undefined>>): void {
  if (!rows.length) return;
  const headers = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  const escape = (value: string | number | boolean | undefined): string => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const csv = [headers.map(escape).join(","), ...rows.map((row) => headers.map((header) => escape(row[header])).join(","))].join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(amount);
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso : new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
}

export function getAdminPassword(): string {
  try {
    return localStorage.getItem(PASSWORD_KEY) || DEFAULT_PASSWORD;
  } catch {
    return DEFAULT_PASSWORD;
  }
}

export function isDefaultAdminPassword(): boolean {
  try {
    return localStorage.getItem(PASSWORD_KEY) === null;
  } catch {
    return true;
  }
}

export function setAdminPassword(password: string): void {
  try {
    localStorage.setItem(PASSWORD_KEY, password);
  } catch {
    // Ignore storage access errors.
  }
}

export function adminLogin(password: string): boolean {
  if (password !== getAdminPassword()) return false;
  try {
    sessionStorage.setItem(SESSION_KEY, "authenticated");
  } catch {
    return false;
  }
  return true;
}

export function adminLogout(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore unavailable storage.
  }
}

export function isAdminLoggedIn(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "authenticated";
  } catch {
    return false;
  }
}
