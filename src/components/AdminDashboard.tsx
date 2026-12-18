import { useEffect, useState, FormEvent } from "react";
import { Anchor, CalendarDays, ChevronRight, ImagePlus, LayoutDashboard, LogOut, Mail, MapPin, Menu, MessageSquare, Pencil, Plus, Save, Trash2, Users, WalletCards, X } from "lucide-react";
import { supabase } from "../lib/supabase";

type DashboardData = {
  counts: Record<string, number>;
  revenue: { total: string; last_7_days: string };
  recent_bookings: Array<{ id: number; guest: string; email: string; destination: string; date: string; guests: number; total: string; status: string }>;
  recent_inquiries: Array<{ id: number; name: string; email: string; subject: string; created_at: string }>;
};

type WebsiteImage = { id: number; section: string; slug: string; title: string; image: string };
type Destination = { id: number; slug: string; name: string; region: string; description: string; price_usd: string; image_url: string; rating: string; is_active: boolean };
type Booking = { id: number; full_name: string; email: string; destination: { id: number; name: string; slug: string }; destination_slug?: string; travel_date: string; guests: number; package_name: string; activities: string[]; total_usd: string; status: string };

const emptyDestination = { slug: "", name: "", region: "", description: "", price_usd: "", image_url: "", rating: "5", is_active: true };

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [images, setImages] = useState<WebsiteImage[]>([]);
  const [imageSection, setImageSection] = useState("gallery");
  const [imageSlug, setImageSlug] = useState("");
  const [imageTitle, setImageTitle] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [photoMessage, setPhotoMessage] = useState("");
  const [csrfToken, setCsrfToken] = useState("");
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [destinationForm, setDestinationForm] = useState(emptyDestination);
  const [editingDestination, setEditingDestination] = useState<number | null>(null);
  const [bookingForm, setBookingForm] = useState({ full_name: "", email: "", destination_slug: "", travel_date: "", guests: "1", package_name: "" });
  const [managementMessage, setManagementMessage] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
        const session = await fetch(`${apiUrl}/auth/session/`, { credentials: "include" });
        const sessionData = await session.json();
        if (!sessionData.authenticated || !sessionData.user?.is_staff) {
          setError("Administrator access is required.");
          return;
        }
        const csrfResponse = await fetch(`${apiUrl}/auth/csrf/`, { credentials: "include" });
        const csrfData = await csrfResponse.json();
        setCsrfToken(csrfData.csrfToken || "");
        const response = await fetch(`${apiUrl}/admin/overview/`, { credentials: "include" });
        const dashboard = await response.json();
        if (!response.ok) throw new Error(dashboard.detail || "Unable to load dashboard.");
        const [destinationResponse, bookingResponse] = await Promise.all([
          fetch(`${apiUrl}/admin/destinations/`, { credentials: "include" }),
          fetch(`${apiUrl}/admin/bookings/`, { credentials: "include" }),
        ]);
        if (!destinationResponse.ok || !bookingResponse.ok) throw new Error("Unable to load admin records.");
        const [destinationData, bookingData] = await Promise.all([destinationResponse.json(), bookingResponse.json()]);
        setDestinations(destinationData);
        setBookings(bookingData);
        setData(dashboard);
      } catch (requestError) {
        setError(requestError instanceof Error ? requestError.message : "Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const loadImages = async () => {
    const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
    const response = await fetch(`${apiUrl}/admin/images/`, { credentials: "include" });
    const payload = await response.json();
    if (response.ok) setImages(payload.images || []);
  };

  useEffect(() => {
    loadImages();
  }, []);

  const logout = async () => {
    const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
    await fetch(`${apiUrl}/auth/logout/`, { method: "POST", credentials: "include" });
    if (supabase) await supabase.auth.signOut();
    window.history.pushState({}, "", "/login");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  const goHome = () => {
    window.history.pushState({}, "", "/explore");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  const formatMoney = (value: string) => `$${Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;

  const adminRequest = async (path: string, method: string, body?: unknown) => {
    const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
    const response = await fetch(`${apiUrl}${path}`, {
      method,
      credentials: "include",
      headers: { "Content-Type": "application/json", "X-CSRFToken": csrfToken },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const payload = response.status === 204 ? null : await response.json();
    if (!response.ok) {
      const detail = payload?.detail;
      throw new Error(typeof detail === "string" ? detail : "Request could not be completed.");
    }
    return payload;
  };

  const saveDestination = async (event: FormEvent) => {
    event.preventDefault();
    setManagementMessage("");
    try {
      const path = editingDestination ? `/admin/destinations/${editingDestination}/` : "/admin/destinations/";
      const saved = await adminRequest(path, editingDestination ? "PATCH" : "POST", destinationForm);
      setDestinations((current) => editingDestination ? current.map((item) => item.id === saved.id ? saved : item) : [saved, ...current]);
      setDestinationForm(emptyDestination);
      setEditingDestination(null);
      setManagementMessage(editingDestination ? "Destination updated." : "Destination created.");
    } catch (saveError) {
      setManagementMessage(saveError instanceof Error ? saveError.message : "Unable to save destination.");
    }
  };

  const editDestination = (destination: Destination) => {
    setEditingDestination(destination.id);
    setDestinationForm({
      slug: destination.slug, name: destination.name, region: destination.region,
      description: destination.description, price_usd: String(destination.price_usd),
      image_url: destination.image_url, rating: String(destination.rating), is_active: destination.is_active,
    });
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  const removeDestination = async (destination: Destination) => {
    if (!window.confirm(`Delete ${destination.name}?`)) return;
    try {
      await adminRequest(`/admin/destinations/${destination.id}/`, "DELETE");
      setDestinations((current) => current.filter((item) => item.id !== destination.id));
      setManagementMessage("Destination deleted.");
    } catch (deleteError) {
      setManagementMessage(deleteError instanceof Error ? deleteError.message : "Unable to delete destination.");
    }
  };

  const createBooking = async (event: FormEvent) => {
    event.preventDefault();
    setManagementMessage("");
    try {
      const created = await adminRequest("/admin/bookings/", "POST", { ...bookingForm, guests: Number(bookingForm.guests) });
      setBookings((current) => [created, ...current]);
      setBookingForm({ full_name: "", email: "", destination_slug: "", travel_date: "", guests: "1", package_name: "" });
      setManagementMessage("Booking created.");
    } catch (createError) {
      setManagementMessage(createError instanceof Error ? createError.message : "Unable to create booking.");
    }
  };

  const updateBookingStatus = async (booking: Booking, status: string) => {
    try {
      const updated = await adminRequest(`/admin/bookings/${booking.id}/`, "PATCH", { status });
      setBookings((current) => current.map((item) => item.id === updated.id ? updated : item));
      setManagementMessage("Booking status updated.");
    } catch (updateError) {
      setManagementMessage(updateError instanceof Error ? updateError.message : "Unable to update booking.");
    }
  };

  const removeBooking = async (booking: Booking) => {
    if (!window.confirm(`Delete the booking for ${booking.full_name}?`)) return;
    try {
      await adminRequest(`/admin/bookings/${booking.id}/`, "DELETE");
      setBookings((current) => current.filter((item) => item.id !== booking.id));
      setManagementMessage("Booking deleted.");
    } catch (deleteError) {
      setManagementMessage(deleteError instanceof Error ? deleteError.message : "Unable to delete booking.");
    }
  };

  const uploadImage = async (event: FormEvent) => {
    event.preventDefault();
    if (!imageFile) {
      setPhotoMessage("Choose a picture first.");
      return;
    }
    if (!imageFile.type.startsWith("image/")) {
      setPhotoMessage("Choose a valid image file.");
      return;
    }
    if (imageFile.size > 10 * 1024 * 1024) {
      setPhotoMessage("The picture must be smaller than 10 MB.");
      return;
    }
    setUploading(true);
    setPhotoMessage("");
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
      const csrfResponse = await fetch(`${apiUrl}/auth/csrf/`, { credentials: "include" });
      const csrfParsed = await readJsonResponse(csrfResponse);
      const freshCsrfToken = typeof csrfParsed.data?.csrfToken === "string" ? csrfParsed.data.csrfToken : csrfToken;
      if (!freshCsrfToken) throw new Error("Security token unavailable. Sign in again and retry.");

      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("section", imageSection);
      formData.append("slug", imageSlug);
      formData.append("title", imageTitle);
      const response = await fetch(`${apiUrl}/admin/images/`, {
        method: "POST",
        credentials: "include",
        headers: { "X-CSRFToken": freshCsrfToken },
        body: formData,
      });
      const parsed = await readJsonResponse(response);
      if (!parsed.ok) {
        const serverDetail = parsed.data?.detail;
        if (typeof serverDetail === "string") throw new Error(serverDetail);
        if (parsed.status === 413) throw new Error("The picture is too large. Choose a file smaller than 10 MB.");
        throw new Error(parsed.text?.trim() || "Unable to upload picture.");
      }
      if (!parsed.data) throw new Error("The server returned an invalid response.");
      setImages((current) => [parsed.data, ...current]);
      setImageFile(null);
      setImageSlug("");
      setImageTitle("");
      setPhotoMessage("Picture uploaded successfully.");
    } catch (uploadError) {
      setPhotoMessage(uploadError instanceof Error ? uploadError.message : "Unable to upload picture.");
    } finally {
      setUploading(false);
    }
  };

  const deleteImage = async (id: number) => {
    if (!window.confirm("Delete this picture?")) return;
    const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
    const response = await fetch(`${apiUrl}/admin/images/${id}/`, { method: "DELETE", credentials: "include" });
    if (response.ok) setImages((current) => current.filter((image) => image.id !== id));
  };

  const readJsonResponse = async (response: Response): Promise<{ ok: boolean; status: number; data: any; text: string }> => {
    const text = await response.text();
    if (!text) return { ok: response.ok, status: response.status, data: null, text: "" };
    try {
      return { ok: response.ok, status: response.status, data: JSON.parse(text), text };
    } catch {
      return { ok: response.ok, status: response.status, data: null, text };
    }
  };

  if (loading) return <main className="grid min-h-screen place-items-center bg-[#07191b] text-white"><div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-300/20 border-t-cyan-300" /></main>;

  if (error) return (
    <main className="grid min-h-screen place-items-center bg-[#07191b] px-5 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-400/15 text-orange-300"><Anchor /></div>
        <h1 className="font-serif text-3xl">Admin access</h1>
        <p className="mt-3 text-sm text-white/55">{error}</p>
        <button onClick={goHome} className="mt-6 h-12 w-full rounded-xl bg-cyan-400 font-bold text-[#08282a]">Return to website</button>
      </div>
    </main>
  );

  const cards = [
    { label: "Total bookings", value: data?.counts.bookings ?? 0, icon: CalendarDays, tone: "text-cyan-300 bg-cyan-300/10" },
    { label: "Pending trips", value: data?.counts.pending ?? 0, icon: MapPin, tone: "text-orange-300 bg-orange-300/10" },
    { label: "Travel inquiries", value: data?.counts.inquiries ?? 0, icon: MessageSquare, tone: "text-violet-300 bg-violet-300/10" },
    { label: "Subscribers", value: data?.counts.subscribers ?? 0, icon: Users, tone: "text-emerald-300 bg-emerald-300/10" },
  ];

  return (
    <main className="min-h-screen bg-[#edf3f2] text-slate-900 lg:flex">
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-[#07191b] text-white transition-transform lg:static lg:w-64 lg:shrink-0 ${menuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="flex h-20 items-center justify-between px-6">
          <button onClick={goHome} className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-orange-400"><Anchor className="h-5 w-5" /></span><span className="font-extrabold">ZANZIBAR<span className="text-orange-400">3D</span></span></button>
          <button onClick={() => setMenuOpen(false)} className="lg:hidden"><X /></button>
        </div>
        <nav className="mt-5 px-4">
          <button className="flex w-full items-center gap-3 rounded-xl bg-cyan-400/10 px-4 py-3 text-sm font-bold text-cyan-300"><LayoutDashboard className="h-5 w-5" />Overview</button>
        </nav>
        <button onClick={logout} className="absolute bottom-6 left-4 right-4 flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-white/55 hover:bg-white/5 hover:text-white"><LogOut className="h-5 w-5" />Sign out</button>
      </aside>

      {menuOpen && <button aria-label="Close menu" onClick={() => setMenuOpen(false)} className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" />}

      <section className="min-w-0 flex-1">
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3"><button onClick={() => setMenuOpen(true)} className="rounded-lg p-2 lg:hidden"><Menu /></button><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">Admin portal</p><h1 className="text-xl font-extrabold">Dashboard overview</h1></div></div>
          <div className="flex items-center gap-2">
            <button onClick={goHome} className="hidden rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600 hover:border-cyan-300 sm:block">View website</button>
            <button onClick={logout} className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-50"><LogOut className="h-4 w-4" /><span className="hidden sm:inline">Sign out</span></button>
          </div>
        </header>

        <div className="mx-auto max-w-7xl p-5 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => <article key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-start justify-between"><div><p className="text-sm font-semibold text-slate-500">{card.label}</p><p className="mt-2 text-3xl font-black tracking-tight">{card.value}</p></div><span className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.tone}`}><card.icon className="h-5 w-5" /></span></div></article>)}
          </div>

          <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_280px]">
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><p className="font-extrabold">Recent bookings</p><p className="mt-0.5 text-xs text-slate-400">Latest customer travel requests</p></div></div>
              <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400"><tr><th className="px-5 py-3">Guest</th><th className="px-5 py-3">Destination</th><th className="px-5 py-3">Travel date</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Total</th></tr></thead><tbody>{data?.recent_bookings.map((booking) => <tr key={booking.id} className="border-t border-slate-100"><td className="px-5 py-4"><p className="font-bold">{booking.guest}</p><p className="mt-1 text-xs text-slate-400">{booking.email}</p></td><td className="px-5 py-4 font-semibold text-slate-600">{booking.destination}</td><td className="px-5 py-4 text-slate-500">{booking.date}</td><td className="px-5 py-4"><span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold capitalize text-orange-700">{booking.status}</span></td><td className="px-5 py-4 text-right font-black">{formatMoney(booking.total)}</td></tr>)}</tbody></table></div>
              {!data?.recent_bookings.length && <p className="px-5 py-10 text-center text-sm text-slate-400">No bookings yet.</p>}
            </section>

            <aside className="space-y-5">
              <section className="rounded-2xl bg-[#07191b] p-5 text-white shadow-lg"><div className="flex items-center justify-between"><p className="text-sm font-semibold text-white/60">Gross revenue</p><WalletCards className="h-5 w-5 text-cyan-300" /></div><p className="mt-4 text-3xl font-black">{formatMoney(data?.revenue.total ?? "0")}</p><p className="mt-2 text-xs text-cyan-300">{formatMoney(data?.revenue.last_7_days ?? "0")} in the last 7 days</p></section>
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="font-extrabold">Recent inquiries</p><div className="mt-4 space-y-3">{data?.recent_inquiries.map((inquiry) => <div key={inquiry.id} className="rounded-xl border border-slate-100 p-3"><div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-50 text-violet-600"><Mail className="h-4 w-4" /></span><div className="min-w-0"><p className="truncate text-sm font-bold">{inquiry.name}</p><p className="mt-1 truncate text-xs text-slate-400">{inquiry.subject}</p></div><ChevronRight className="ml-auto h-4 w-4 shrink-0 text-slate-300" /></div></div>)}</div>{!data?.recent_inquiries.length && <p className="py-6 text-center text-sm text-slate-400">No inquiries yet.</p>}</section>
            </aside>
          </div>

          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5"><p className="font-extrabold">Manage bookings</p><p className="mt-0.5 text-xs text-slate-400">Create bookings, change status, or remove records</p></div>
            <form onSubmit={createBooking} className="mb-5 grid gap-3 md:grid-cols-3 xl:grid-cols-6">
              <input required value={bookingForm.full_name} onChange={(event) => setBookingForm({ ...bookingForm, full_name: event.target.value })} placeholder="Guest name" className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <input required type="email" value={bookingForm.email} onChange={(event) => setBookingForm({ ...bookingForm, email: event.target.value })} placeholder="Email" className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <select required value={bookingForm.destination_slug} onChange={(event) => setBookingForm({ ...bookingForm, destination_slug: event.target.value })} className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400"><option value="">Choose destination</option>{destinations.filter((item) => item.is_active).map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}</select>
              <input required type="date" min={new Date().toISOString().slice(0, 10)} value={bookingForm.travel_date} onChange={(event) => setBookingForm({ ...bookingForm, travel_date: event.target.value })} className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <input required type="number" min="1" value={bookingForm.guests} onChange={(event) => setBookingForm({ ...bookingForm, guests: event.target.value })} placeholder="Guests" className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <div className="flex gap-2"><input value={bookingForm.package_name} onChange={(event) => setBookingForm({ ...bookingForm, package_name: event.target.value })} placeholder="Package (optional)" className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" /><button title="Create booking" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#07191b] text-white"><Plus className="h-5 w-5" /></button></div>
            </form>
            <div className="overflow-x-auto"><table className="w-full min-w-[820px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400"><tr><th className="px-4 py-3">Guest</th><th className="px-4 py-3">Destination</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Total</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr></thead><tbody>{bookings.map((booking) => <tr key={booking.id} className="border-t border-slate-100"><td className="px-4 py-3"><p className="font-bold">{booking.full_name}</p><p className="text-xs text-slate-400">{booking.email}</p></td><td className="px-4 py-3">{booking.destination.name}</td><td className="px-4 py-3">{booking.travel_date}</td><td className="px-4 py-3 font-bold">{formatMoney(booking.total_usd)}</td><td className="px-4 py-3"><select aria-label={`Status for ${booking.full_name}`} value={booking.status} onChange={(event) => updateBookingStatus(booking, event.target.value)} className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs capitalize"><option value="pending">Pending</option><option value="confirmed">Confirmed</option><option value="cancelled">Cancelled</option></select></td><td className="px-4 py-3 text-right"><button onClick={() => removeBooking(booking)} aria-label={`Delete booking for ${booking.full_name}`} className="rounded-lg p-2 text-red-500 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button></td></tr>)}</tbody></table></div>
            {!bookings.length && <p className="py-8 text-center text-sm text-slate-400">No bookings to manage yet.</p>}
          </section>

          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5"><p className="font-extrabold">Manage destinations</p><p className="mt-0.5 text-xs text-slate-400">Create, edit, activate, or delete destinations</p></div>
            <form onSubmit={saveDestination} className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              <input required value={destinationForm.name} onChange={(event) => setDestinationForm({ ...destinationForm, name: event.target.value })} placeholder="Destination name" className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <input required value={destinationForm.slug} onChange={(event) => setDestinationForm({ ...destinationForm, slug: event.target.value })} placeholder="URL slug" className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <input required value={destinationForm.region} onChange={(event) => setDestinationForm({ ...destinationForm, region: event.target.value })} placeholder="Region" className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <input required type="number" min="0" step="0.01" value={destinationForm.price_usd} onChange={(event) => setDestinationForm({ ...destinationForm, price_usd: event.target.value })} placeholder="Price (USD)" className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <input type="number" min="0" max="5" step="0.1" value={destinationForm.rating} onChange={(event) => setDestinationForm({ ...destinationForm, rating: event.target.value })} placeholder="Rating" className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <input value={destinationForm.image_url} onChange={(event) => setDestinationForm({ ...destinationForm, image_url: event.target.value })} placeholder="Image URL (optional)" className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <textarea value={destinationForm.description} onChange={(event) => setDestinationForm({ ...destinationForm, description: event.target.value })} placeholder="Description" className="min-h-11 rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-cyan-400" />
              <div className="flex flex-wrap items-center gap-3"><label className="flex items-center gap-2 text-sm font-semibold text-slate-600"><input type="checkbox" checked={destinationForm.is_active} onChange={(event) => setDestinationForm({ ...destinationForm, is_active: event.target.checked })} className="h-4 w-4 accent-cyan-600" />Active</label><button className="flex h-11 items-center gap-2 rounded-xl bg-[#07191b] px-4 text-sm font-bold text-white"><Save className="h-4 w-4" />{editingDestination ? "Save changes" : "Add destination"}</button>{editingDestination && <button type="button" onClick={() => { setEditingDestination(null); setDestinationForm(emptyDestination); }} className="h-11 rounded-xl border border-slate-200 px-4 text-sm font-bold text-slate-600">Cancel</button>}</div>
            </form>
            <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400"><tr><th className="px-4 py-3">Destination</th><th className="px-4 py-3">Region</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Visibility</th><th className="px-4 py-3 text-right">Actions</th></tr></thead><tbody>{destinations.map((destination) => <tr key={destination.id} className="border-t border-slate-100"><td className="px-4 py-3"><p className="font-bold">{destination.name}</p><p className="text-xs text-slate-400">/{destination.slug}</p></td><td className="px-4 py-3">{destination.region}</td><td className="px-4 py-3">{formatMoney(destination.price_usd)}</td><td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${destination.is_active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{destination.is_active ? "Active" : "Hidden"}</span></td><td className="px-4 py-3 text-right"><button onClick={() => editDestination(destination)} aria-label={`Edit ${destination.name}`} className="rounded-lg p-2 text-cyan-700 hover:bg-cyan-50"><Pencil className="h-4 w-4" /></button><button onClick={() => removeDestination(destination)} aria-label={`Delete ${destination.name}`} className="rounded-lg p-2 text-red-500 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button></td></tr>)}</tbody></table></div>
            {managementMessage && <p role="status" className="mt-4 text-sm font-semibold text-cyan-700">{managementMessage}</p>}
            {!destinations.length && <p className="py-8 text-center text-sm text-slate-400">No destinations yet.</p>}
          </section>

          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div><p className="font-extrabold">Website pictures</p><p className="mt-0.5 text-xs text-slate-400">Upload photos for galleries and destination cards</p></div>
              <ImagePlus className="h-5 w-5 text-cyan-600" />
            </div>
            <form onSubmit={uploadImage} className="grid gap-3 md:grid-cols-[160px_180px_1fr_240px]">
              <select value={imageSection} onChange={(event) => setImageSection(event.target.value)} className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400">
                <option value="gallery">Gallery</option>
                <option value="destination">Destination</option>
                <option value="hero">Hero</option>
              </select>
              <input value={imageSlug} onChange={(event) => setImageSlug(event.target.value)} placeholder="Slug: nungwi, paje..." className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <input value={imageTitle} onChange={(event) => setImageTitle(event.target.value)} placeholder="Picture title / caption" className="h-11 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-cyan-400" />
              <label className="flex h-11 cursor-pointer items-center justify-center rounded-xl border border-dashed border-cyan-300 bg-cyan-50 px-3 text-sm font-bold text-cyan-700">
                {imageFile ? imageFile.name : "Choose picture"}
                <input type="file" accept="image/*" onChange={(event) => setImageFile(event.target.files?.[0] || null)} className="hidden" />
              </label>
              <button disabled={uploading} className="md:col-span-4 h-11 rounded-xl bg-[#07191b] text-sm font-bold text-white disabled:opacity-60">
                {uploading ? "Uploading..." : "Upload picture"}
              </button>
            </form>
            {photoMessage && <p className="mt-3 text-sm font-semibold text-cyan-700">{photoMessage}</p>}
            {images.length > 0 && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {images.map((image) => (
                  <article key={image.id} className="group relative overflow-hidden rounded-xl border border-slate-200">
                    <img src={image.image} alt={image.title || "Website picture"} className="h-36 w-full object-cover" />
                    <div className="p-3"><p className="truncate text-sm font-bold">{image.title || "Untitled"}</p><p className="mt-1 text-xs capitalize text-slate-400">{image.section}{image.slug ? ` · ${image.slug}` : ""}</p></div>
                    <button onClick={() => deleteImage(image.id)} aria-label="Delete picture" className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-red-500 shadow"><Trash2 className="h-4 w-4" /></button>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}
