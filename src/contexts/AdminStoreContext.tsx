import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { DestinationId, CurrencyCode, Lang } from "./LanguageContext";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import { addBooking as addStoreBooking, addSubscriber as addSubscriberStore, adminLogin, adminLogout, deleteBooking as deleteBookingStore, deleteSubscriber as deleteSubscriberStore, getBookings, getSubscribers, isAdminLoggedIn, updateBooking as updateBookingStore } from "../lib/store";

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface BookingRecord {
  id: string; createdAt: string; fullName: string; email: string; phone: string;
  destination: DestinationId; date: string; guests: number; packageName?: string; days?: number;
  activities?: string[]; totalUsd: number; language: string; status: BookingStatus; notes?: string; demo?: boolean;
}
export interface DestinationRecord { id: string; slug: DestinationId; name: string; region: string; description: string; priceUsd: number; imageUrl: string; rating: number; isActive: boolean; sortOrder: number }
export interface PricingConfig { currencyRates: Record<CurrencyCode, number>; destinationPrices: Record<DestinationId, number>; hotelRates: Record<string, number>; addonRates: Record<string, number> }
export interface SubscriberRecord { id: string; email: string; createdAt: string; language: string; demo?: boolean }
export interface ConciergeInquiry { id: string; name?: string; email?: string; subject?: string; message: string; language: string; createdAt: string }
export interface SiteSettings { whatsapp: string; email: string; contactPhone: string; instagramUrl?: string; facebookUrl?: string; maintenanceMode: boolean; announcement?: string }

export const DEFAULT_PRICING: PricingConfig = {
  currencyRates: { USD: 1, TZS: 2650, EUR: 0.92, GBP: 0.79 },
  destinationPrices: { nungwi: 120, kendwa: 110, paje: 95, stonetown: 75, jozani: 55, prison: 65 },
  hotelRates: { bungalow: 85, riad: 155, villa: 320 },
  addonRates: { safariBlue: 65, mnemba: 55, spiceCooking: 40, jozaniWalk: 35, sunsetTaarab: 45 },
};
export const DEFAULT_SETTINGS: SiteSettings = { whatsapp: "+255 618 180 128", email: "info@zanzibartravel.co.tz", contactPhone: "+255 618 180 128", maintenanceMode: false };

interface AdminStoreValue {
  mode: "supabase" | "local"; loading: boolean; error: string;
  isAdmin: boolean; adminEmail: string;
  bookings: BookingRecord[]; destinations: DestinationRecord[]; pricing: PricingConfig; subscribers: SubscriberRecord[]; inquiries: ConciergeInquiry[]; settings: SiteSettings;
  refreshAdminData: () => Promise<void>; refreshPublicData: () => Promise<void>; signIn: (email: string, password: string) => Promise<void>; signOut: () => Promise<void>; updateAccount: (email?: string, password?: string) => Promise<void>;
  addPublicBooking: (data: Omit<BookingRecord, "id" | "createdAt" | "status" | "demo">) => Promise<string>; addSubscriber: (email: string, language: Lang | string) => Promise<SubscriberRecord>; addInquiry: (data: Omit<ConciergeInquiry, "id" | "createdAt">) => Promise<void>;
  updateBooking: (id: string, patch: Partial<BookingRecord>) => Promise<void>; deleteBooking: (id: string) => Promise<void>; deleteSubscriber: (id: string) => Promise<void>; deleteInquiry: (id: string) => Promise<void>;
  saveDestination: (data: Partial<DestinationRecord> & Pick<DestinationRecord,"slug" | "name">, id?: string) => Promise<void>; deleteDestination: (id: string) => Promise<void>; savePricing: (pricing: PricingConfig) => Promise<void>; saveSettings: (settings: SiteSettings) => Promise<void>; downloadBackup: () => void;
}

const AdminStoreContext = createContext<AdminStoreValue | undefined>(undefined);

const mapBooking = (row: any): BookingRecord => ({ id: row.reference || row.id, createdAt: row.created_at, fullName: row.full_name, email: row.email, phone: row.phone || "", destination: row.destination as DestinationId, date: row.travel_date, guests: row.guests, packageName: row.package_name || undefined, days: row.days || undefined, activities: row.activities || [], totalUsd: Number(row.total_usd), language: row.language, status: row.status, notes: row.notes || undefined });
const mapDestination = (row: any): DestinationRecord => ({ id: row.id, slug: row.slug, name: row.name, region: row.region || "", description: row.description || "", priceUsd: Number(row.price_usd), imageUrl: row.image_url || "", rating: Number(row.rating), isActive: row.is_active, sortOrder: row.sort_order || 0 });

export function AdminStoreProvider({ children }: { children: ReactNode }) {
  const [mode] = useState<"supabase" | "local">(isSupabaseConfigured ? "supabase" : "local");
  const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState(false); const [adminEmail, setAdminEmail] = useState("");
  const [bookings, setBookings] = useState<BookingRecord[]>([]); const [destinations, setDestinations] = useState<DestinationRecord[]>([]);
  const [pricing, setPricing] = useState<PricingConfig>(DEFAULT_PRICING); const [subscribers, setSubscribers] = useState<SubscriberRecord[]>([]);
  const [inquiries, setInquiries] = useState<ConciergeInquiry[]>([]); const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  const refreshPublicData = useCallback(async () => {
    if (mode === "local") {
      setDestinations(["nungwi","kendwa","paje","stonetown","jozani","prison"].map((slug, i) => ({ id: slug, slug: slug as DestinationId, name: ["Nungwi Beach","Kendwa Beach","Paje Lagoon","Stone Town","Jozani Forest","Prison Island"][i], region: "Zanzibar", description: "", priceUsd: DEFAULT_PRICING.destinationPrices[slug as DestinationId], imageUrl: "", rating: 5, isActive: true, sortOrder: i })));
      setPricing(DEFAULT_PRICING); setSettings(DEFAULT_SETTINGS); return;
    }
    if (!supabase) return;
    const [d, p, s] = await Promise.all([
      supabase.from("destinations").select("*").eq("is_active", true).order("sort_order"),
      supabase.from("pricing_config").select("*").eq("id", 1).maybeSingle(),
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    ]);
    if (d.error) throw d.error; if (p.error) throw p.error; if (s.error) throw s.error;
    setDestinations((d.data || []).map(mapDestination));
    if (p.data) setPricing({ currencyRates: p.data.currency_rates, destinationPrices: p.data.destination_prices, hotelRates: p.data.hotel_rates, addonRates: p.data.addon_rates });
    if (s.data) setSettings({ whatsapp: s.data.whatsapp, email: s.data.email, contactPhone: s.data.contact_phone, instagramUrl: s.data.instagram_url || undefined, facebookUrl: s.data.facebook_url || undefined, maintenanceMode: s.data.maintenance_mode, announcement: s.data.announcement || undefined });
  }, [mode]);

  const refreshAdminData = useCallback(async () => {
    if (mode === "local") { setBookings(getBookings()); setSubscribers(getSubscribers()); return; }
    if (!supabase || !isAdmin) return;
    const [b, s, i, d, p, settingsRow] = await Promise.all([
      supabase.from("bookings").select("*").order("created_at", { ascending: false }),
      supabase.from("subscribers").select("*").order("created_at", { ascending: false }),
      supabase.from("inquiries").select("*").order("created_at", { ascending: false }),
      supabase.from("destinations").select("*").order("sort_order"),
      supabase.from("pricing_config").select("*").eq("id",1).maybeSingle(),
      supabase.from("site_settings").select("*").eq("id",1).maybeSingle(),
    ]);
    const failed = [b,s,i,d,p,settingsRow].find((result) => result.error);
    if (failed?.error) throw failed.error;
    setBookings((b.data || []).map(mapBooking));
    setSubscribers((s.data || []).map((row: any) => ({ id: row.id, email: row.email, createdAt: row.created_at, language: row.language })));
    setInquiries((i.data || []).map((row: any) => ({ id: row.id, name: row.name || undefined, email: row.email || undefined, subject: row.subject || undefined, message: row.message, language: row.language, createdAt: row.created_at })));
    setDestinations((d.data || []).map(mapDestination));
    if (p.data) setPricing({ currencyRates: p.data.currency_rates, destinationPrices: p.data.destination_prices, hotelRates: p.data.hotel_rates, addonRates: p.data.addon_rates });
    if (settingsRow.data) setSettings({ whatsapp: settingsRow.data.whatsapp, email: settingsRow.data.email, contactPhone: settingsRow.data.contact_phone, instagramUrl: settingsRow.data.instagram_url || undefined, facebookUrl: settingsRow.data.facebook_url || undefined, maintenanceMode: settingsRow.data.maintenance_mode, announcement: settingsRow.data.announcement || undefined });
  }, [mode, isAdmin]);

  useEffect(() => { (async () => { try { await refreshPublicData(); } catch (e) { setError(e instanceof Error ? e.message : "Unable to load data."); } finally { setLoading(false); } })(); }, [refreshPublicData]);

  useEffect(() => {
    if (mode === "local") { setIsAdmin(isAdminLoggedIn()); setAdminEmail("Local Administrator"); return; }
    if (!supabase) return;
    const client = supabase;
    const syncAuth = async () => {
      const { data } = await client.auth.getSession(); const user = data.session?.user || null;
      if (!user) { setIsAdmin(false); setAdminEmail(""); return; }
      const { data: admin } = await client.from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
      setIsAdmin(Boolean(admin)); setAdminEmail(user.email || "");
    };
    void syncAuth();
    const { data: listener } = client.auth.onAuthStateChange(() => { void syncAuth(); });
    return () => listener.subscription.unsubscribe();
  }, [mode]);

  useEffect(() => { if (isAdmin) void refreshAdminData().catch((e) => setError(e instanceof Error ? e.message : "Unable to load admin data.")); }, [isAdmin, refreshAdminData]);

  const signIn = async (email: string, password: string) => {
    setError("");
    if (mode === "local") { if (!adminLogin(password)) throw new Error("Invalid password."); setIsAdmin(true); setAdminEmail(email); return; }
    if (!supabase) throw new Error("Supabase is not configured.");
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (authError) throw authError;
    const { data: admin, error: adminError } = await supabase.from("admin_users").select("user_id").eq("user_id", data.user.id).maybeSingle();
    if (adminError) throw adminError;
    if (!admin) { await supabase.auth.signOut(); throw new Error("This account is not an administrator."); }
    setIsAdmin(true); setAdminEmail(data.user.email || email);
  };
  const signOut = async () => { if (mode === "local") adminLogout(); else if (supabase) await supabase.auth.signOut(); setIsAdmin(false); setAdminEmail(""); };
  const updateAccount = async (email?: string, password?: string) => { if (!supabase) throw new Error("Supabase is not configured."); const attrs: { email?: string; password?: string } = {}; if (email?.trim()) attrs.email = email.trim(); if (password) attrs.password = password; if (!Object.keys(attrs).length) return; const { error: updateError } = await supabase.auth.updateUser(attrs); if (updateError) throw updateError; };

  const addPublicBooking = async (data: Omit<BookingRecord, "id" | "createdAt" | "status" | "demo">) => {
    if (mode === "local") { return addStoreBooking({ ...data, status: "pending" }).id; }
    if (!supabase) throw new Error("Supabase is not configured.");
    const { data: result, error: rpcError } = await supabase.rpc("create_public_booking", { p_full_name: data.fullName, p_email: data.email, p_phone: data.phone, p_destination: data.destination, p_travel_date: data.date, p_guests: data.guests, p_package_name: data.packageName, p_days: data.days, p_activities: data.activities || [], p_total_usd: data.totalUsd, p_language: data.language });
    if (rpcError) throw rpcError;
    return String(result);
  };
  const addSubscriber = async (email: string, language: string) => {
    const normalized = email.trim().toLowerCase();
    if (mode === "local") { const existing = addSubscriberStore(normalized, language); if (!existing) throw new Error("Unable to subscribe."); return existing; }
    if (!supabase) throw new Error("Supabase is not configured.");
    const { data, error: insertError } = await supabase.from("subscribers").insert({ email: normalized, language }).select("*").single();
    if (insertError) { if (insertError.code === "23505") throw new Error("This email is already subscribed."); throw insertError; }
    return { id: data.id, email: data.email, createdAt: data.created_at, language: data.language };
  };
  const addInquiry = async (data: Omit<ConciergeInquiry,"id"|"createdAt">) => { if (mode === "local") return; if (!supabase) throw new Error("Supabase is not configured."); const { error: insertError } = await supabase.from("inquiries").insert({ name: data.name, email: data.email, subject: data.subject, message: data.message, language: data.language }); if (insertError) throw insertError; };

  const updateBooking = async (id: string, patch: Partial<BookingRecord>) => { if (mode === "local") { updateBookingStore(id, patch); setBookings(getBookings()); return; } if (!supabase) return; const { error: updateError } = await supabase.from("bookings").update({ status: patch.status, notes: patch.notes }).eq("reference", id); if (updateError) throw updateError; await refreshAdminData(); };
  const deleteBooking = async (id: string) => { if (mode === "local") { deleteBookingStore(id); setBookings(getBookings()); return; } if (!supabase) return; const { error: deleteError } = await supabase.from("bookings").delete().eq("reference", id); if (deleteError) throw deleteError; await refreshAdminData(); };
  const deleteSubscriber = async (id: string) => { if (mode === "local") { deleteSubscriberStore(id); setSubscribers(getSubscribers()); return; } if (!supabase) return; const { error } = await supabase.from("subscribers").delete().eq("id", id); if (error) throw error; await refreshAdminData(); };
  const deleteInquiry = async (id: string) => { if (!supabase) return; const { error } = await supabase.from("inquiries").delete().eq("id", id); if (error) throw error; await refreshAdminData(); };
  const saveDestination = async (data: Partial<DestinationRecord> & Pick<DestinationRecord,"slug"|"name">, id?: string) => { if (!supabase) return; const payload = { slug: data.slug, name: data.name, region: data.region || "", description: data.description || "", price_usd: data.priceUsd || 0, image_url: data.imageUrl || "", rating: data.rating || 5, is_active: data.isActive ?? true, sort_order: data.sortOrder || 0 }; const query = id ? supabase.from("destinations").update(payload).eq("id", id) : supabase.from("destinations").insert(payload); const { error } = await query; if (error) throw error; await refreshAdminData(); };
  const deleteDestination = async (id: string) => { if (!supabase) return; const { error } = await supabase.from("destinations").delete().eq("id", id); if (error) throw error; await refreshAdminData(); };
  const savePricing = async (next: PricingConfig) => { if (!supabase) return; const { error } = await supabase.from("pricing_config").update({ currency_rates: next.currencyRates, destination_prices: next.destinationPrices, hotel_rates: next.hotelRates, addon_rates: next.addonRates }).eq("id",1); if (error) throw error; setPricing(next); };
  const saveSettings = async (next: SiteSettings) => { if (!supabase) return; const { error } = await supabase.from("site_settings").update({ whatsapp: next.whatsapp, email: next.email, contact_phone: next.contactPhone, instagram_url: next.instagramUrl || null, facebook_url: next.facebookUrl || null, maintenance_mode: next.maintenanceMode, announcement: next.announcement || null }).eq("id",1); if (error) throw error; setSettings(next); };
  const downloadBackup = () => { const blob = new Blob([JSON.stringify({ bookings, destinations, pricing, subscribers, inquiries, settings }, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `zanzibar3d-backup-${new Date().toISOString().slice(0,10)}.json`; a.click(); URL.revokeObjectURL(url); };

  const value = useMemo<AdminStoreValue>(() => ({ mode, loading, error, isAdmin, adminEmail, bookings, destinations, pricing, subscribers, inquiries, settings, refreshAdminData, refreshPublicData, signIn, signOut, updateAccount, addPublicBooking, addSubscriber, addInquiry, updateBooking, deleteBooking, deleteSubscriber, deleteInquiry, saveDestination, deleteDestination, savePricing, saveSettings, downloadBackup }), [mode,loading,error,isAdmin,adminEmail,bookings,destinations,pricing,subscribers,inquiries,settings,refreshAdminData,refreshPublicData]);
  return <AdminStoreContext.Provider value={value}>{children}</AdminStoreContext.Provider>;
}

export function useAdminStore() { const value = useContext(AdminStoreContext); if (!value) throw new Error("useAdminStore must be used within AdminStoreProvider"); return value; }
