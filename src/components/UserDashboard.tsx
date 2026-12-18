import { useEffect, useState } from "react";
import { Anchor, Bell, CalendarDays, CheckCircle2, Clock3, LogOut, MapPin, RefreshCw, XCircle } from "lucide-react";

interface UserBooking {
  id: number;
  destination: { name: string; slug: string };
  travel_date: string;
  guests: number;
  package_name: string;
  total_usd: string | null;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  created_at: string;
  updated_at: string;
}

type BookingStatus = UserBooking["status"];
type BookingFilter = "all" | BookingStatus;

const statusStyle: Record<UserBooking["status"], string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  completed: "bg-cyan-50 text-cyan-700 border-cyan-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
};

export default function UserDashboard() {
  const [bookings, setBookings] = useState<UserBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userName, setUserName] = useState("My account");
  const [userEmail, setUserEmail] = useState("");
  const [bookingFilter, setBookingFilter] = useState<BookingFilter>("all");
  const [notificationsEnabled, setNotificationsEnabled] = useState(typeof Notification !== "undefined" && Notification.permission === "granted");
  const [notification, setNotification] = useState("");

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  const loadBookings = async (showLoading = false) => {
    if (showLoading) setLoading(true);
    setError("");
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
      const [sessionResponse, bookingResponse] = await Promise.all([
        fetch(`${apiUrl}/auth/session/`, { credentials: "include" }),
        fetch(`${apiUrl}/auth/bookings/`, { credentials: "include" }),
      ]);
      const session = await sessionResponse.json();
      if (!session.authenticated) {
        navigateTo("/login");
        return;
      }
      setUserName(session.user?.name || "My account");
      setUserEmail(session.user?.email || "");
      const payload = await bookingResponse.json();
      if (!bookingResponse.ok) throw new Error(payload.detail || "Unable to load bookings.");
      const next = Array.isArray(payload) ? payload : [];

      const previous = JSON.parse(localStorage.getItem("zanzibar3d_booking_statuses") || "{}") as Record<string, string>;
      const changed = next.find((booking: UserBooking) => previous[String(booking.id)] && previous[String(booking.id)] !== booking.status);
      if (changed) {
        const message = `Booking #${changed.id} is now ${changed.status}.`;
        setNotification(message);
        if (typeof Notification !== "undefined" && Notification.permission === "granted") {
          new Notification("Zanzibar3D booking update", { body: message });
        }
      }
      localStorage.setItem("zanzibar3d_booking_statuses", JSON.stringify(Object.fromEntries(next.map((booking: UserBooking) => [String(booking.id), booking.status]))));
      setBookings(next);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadBookings(true);
    const interval = window.setInterval(() => void loadBookings(false), 30000);
    return () => window.clearInterval(interval);
  }, []);

  const enableNotifications = async () => {
    if (typeof Notification === "undefined") {
      setNotification("Browser notifications are not supported on this device.");
      return;
    }
    const permission = await Notification.requestPermission();
    setNotificationsEnabled(permission === "granted");
    setNotification(permission === "granted" ? "Booking notifications enabled." : "Notification permission was not granted.");
  };

  const logout = async () => {
    const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
    await fetch(`${apiUrl}/auth/logout/`, { method: "POST", credentials: "include" });
    navigateTo("/explore");
  };

  const statusIcon = (status: UserBooking["status"]) => {
    if (status === "confirmed") return <CheckCircle2 className="h-4 w-4" />;
    if (status === "cancelled") return <XCircle className="h-4 w-4" />;
    if (status === "completed") return <CheckCircle2 className="h-4 w-4" />;
    return <Clock3 className="h-4 w-4" />;
  };

  const statusDescription: Record<BookingStatus, string> = {
    pending: "Your request is waiting for confirmation.",
    confirmed: "Your trip is confirmed. Get ready to explore!",
    completed: "This trip has been completed. Thank you for traveling with us.",
    cancelled: "This booking has been cancelled.",
  };
  const filters: { value: BookingFilter; label: string }[] = [
    { value: "all", label: "All bookings" },
    { value: "pending", label: "Pending" },
    { value: "confirmed", label: "Confirmed" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: "Cancelled" },
  ];
  const visibleBookings = bookingFilter === "all"
    ? bookings
    : bookings.filter((booking) => booking.status === bookingFilter);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <button type="button" onClick={() => navigateTo("/explore")} className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-orange-500 text-white"><Anchor className="h-5 w-5" /></span><span className="font-extrabold">ZANZIBAR<span className="text-orange-500">3D</span></span></button>
          <button type="button" onClick={logout} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-600 hover:border-red-200 hover:text-red-600"><LogOut className="h-4 w-4" />Sign out</button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">Traveler dashboard</p><h1 className="mt-2 text-3xl font-black">Welcome, {userName}</h1><p className="mt-2 text-sm text-slate-500">Track booking requests and status updates in real time.</p>{userEmail && <p className="mt-1 text-xs text-slate-400">Bookings linked to {userEmail}</p>}</div>
          <button type="button" onClick={enableNotifications} className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold ${notificationsEnabled ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-slate-900 text-white"}`}><Bell className="h-4 w-4" />{notificationsEnabled ? "Notifications enabled" : "Enable notifications"}</button>
        </div>

        {notification && <div role="status" className="mt-5 flex items-center justify-between rounded-2xl border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm font-semibold text-cyan-800"><span>{notification}</span><button type="button" aria-label="Dismiss notification" onClick={() => setNotification("")}><XCircle className="h-4 w-4" /></button></div>}

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "All bookings", value: bookings.length, color: "bg-slate-900 text-white" },
            { label: "Pending", value: bookings.filter((item) => item.status === "pending").length, color: "bg-amber-50 text-amber-700" },
            { label: "Confirmed", value: bookings.filter((item) => item.status === "confirmed").length, color: "bg-emerald-50 text-emerald-700" },
            { label: "Completed", value: bookings.filter((item) => item.status === "completed").length, color: "bg-cyan-50 text-cyan-700" },
            { label: "Cancelled", value: bookings.filter((item) => item.status === "cancelled").length, color: "bg-red-50 text-red-700" },
          ].map((card) => <div key={card.label} className={`rounded-2xl p-4 ${card.color}`}><p className="text-sm font-semibold opacity-80">{card.label}</p><p className="mt-1 text-2xl font-black">{card.value}</p></div>)}
        </div>

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="font-extrabold">My bookings</h2><p className="mt-1 text-xs text-slate-500">Status refreshes automatically every 30 seconds</p></div><button type="button" onClick={() => void loadBookings(true)} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100" aria-label="Refresh bookings"><RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /></button></div>
          {!loading && !error && bookings.length > 0 && <div className="flex flex-wrap gap-2 border-b border-slate-100 px-5 py-3">{filters.map((filter) => {
            const count = filter.value === "all" ? bookings.length : bookings.filter((booking) => booking.status === filter.value).length;
            return <button key={filter.value} type="button" onClick={() => setBookingFilter(filter.value)} aria-pressed={bookingFilter === filter.value} className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${bookingFilter === filter.value ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 text-slate-600 hover:border-slate-400"}`}>{filter.label} <span className="ml-1 opacity-70">{count}</span></button>;
          })}</div>}
          {loading ? <div className="py-16 text-center text-sm text-slate-400">Loading bookings…</div> : error ? <div className="py-12 text-center text-sm text-red-600">{error}</div> : bookings.length === 0 ? <div className="py-16 text-center"><CalendarDays className="mx-auto h-8 w-8 text-slate-300" /><p className="mt-3 font-bold">No bookings yet</p><p className="mt-1 text-sm text-slate-500">Your trip requests will appear here with their latest status.</p><button type="button" onClick={() => { navigateTo("/explore"); window.setTimeout(() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" }), 100); }} className="mt-4 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-bold text-white">Plan a trip</button></div> : visibleBookings.length === 0 ? <div className="py-12 text-center text-sm text-slate-500">No {bookingFilter} bookings.</div> : <div className="divide-y divide-slate-100">{visibleBookings.map((booking) => <article key={booking.id} className="grid gap-4 px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center"><div className="flex gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-600"><MapPin className="h-5 w-5" /></span><div><p className="font-bold">{booking.destination?.name || "Zanzibar trip"}</p><p className="mt-1 text-sm text-slate-500">Booking #{booking.id} · {booking.travel_date} · {booking.guests} guest{booking.guests === 1 ? "" : "s"}</p>{booking.package_name && <p className="mt-1 text-xs text-slate-400">{booking.package_name}</p>}<p className="mt-2 text-xs text-slate-500">{statusDescription[booking.status]}</p></div></div><div className="flex items-center justify-between gap-4 sm:justify-end"><p className="text-sm font-black">${Number(booking.total_usd || 0).toLocaleString()}</p><span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold capitalize ${statusStyle[booking.status]}`}>{statusIcon(booking.status)}{booking.status}</span></div></article>)}</div>}
        </section>
      </div>
    </main>
  );
}
