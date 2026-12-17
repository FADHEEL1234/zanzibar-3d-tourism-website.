import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, MapPin, MessageCircle, Users, Wallet } from "lucide-react";
import { DEST_LABELS, formatDate, formatUsd, type BookingRecord, type BookingStatus, type SubscriberRecord } from "../lib/store";
import StatusBadge from "./StatusBadge";

const statusColors: Record<BookingStatus, string> = { pending: "bg-amber-400", confirmed: "bg-emerald-500", completed: "bg-sky-500", cancelled: "bg-rose-500" };
const statusNames: BookingStatus[] = ["pending", "confirmed", "completed", "cancelled"];

export default function OverviewPanel({ bookings, subscribers, onOpenBookings }: { bookings: BookingRecord[]; subscribers: SubscriberRecord[]; onOpenBookings: () => void }) {
  const active = bookings.filter((booking) => booking.status !== "cancelled");
  const revenue = active.reduce((sum, booking) => sum + booking.totalUsd, 0);
  const guests = active.reduce((sum, booking) => sum + booking.guests, 0);
  const pending = bookings.filter((booking) => booking.status === "pending").length;
  const months = Array.from({ length: 6 }, (_, index) => {
    const month = new Date();
    month.setDate(1);
    month.setMonth(month.getMonth() - (5 - index));
    const monthBookings = active.filter((booking) => {
      const created = new Date(booking.createdAt);
      return created.getMonth() === month.getMonth() && created.getFullYear() === month.getFullYear();
    });
    return { label: month.toLocaleDateString("en", { month: "short" }), value: monthBookings.reduce((sum, item) => sum + item.totalUsd, 0) };
  });
  const maxRevenue = Math.max(...months.map((month) => month.value), 1);
  const destinations = Object.entries(DEST_LABELS).map(([id, label]) => ({ id, label, count: bookings.filter((booking) => booking.destination === id && booking.status !== "cancelled").length })).sort((a, b) => b.count - a.count).slice(0, 5);
  const maxDestination = Math.max(...destinations.map((destination) => destination.count), 1);
  const cards = [
    { label: "Mapato / Revenue", value: formatUsd(revenue), icon: Wallet, style: "from-orange-500 to-amber-400" },
    { label: "Bookings zote / Total Bookings", value: String(bookings.length), icon: CalendarDays, style: "from-violet-500 to-indigo-400" },
    { label: "Wageni / Total Guests", value: String(guests), icon: Users, style: "from-emerald-500 to-teal-400" },
    { label: "Subscribers", value: String(subscribers.length), icon: MessageCircle, style: "from-sky-500 to-cyan-400" },
  ];

  return <div className="space-y-6">
    {pending > 0 && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-bold text-amber-900">Una bookings {pending} zinahitaji umakini / {pending} bookings need attention</p><p className="mt-1 text-sm text-amber-800">Review pending requests and respond to your guests.</p></div><button onClick={onOpenBookings} className="inline-flex items-center gap-2 self-start rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-600">Open Bookings <ArrowRight className="h-4 w-4" /></button></motion.div>}
    <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">{cards.map((card, index) => <motion.article key={card.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><div><p className="text-sm font-semibold text-slate-500">{card.label}</p><p className="mt-2 text-2xl font-black tracking-tight text-slate-900">{card.value}</p></div><span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${card.style} text-white shadow-lg`}><card.icon className="h-5 w-5" /></span></div></motion.article>)}</div>
    <div className="grid gap-6 xl:grid-cols-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-3"><div className="mb-5"><h2 className="font-extrabold">Mapato ya miezi 6 / Revenue</h2><p className="mt-1 text-sm text-slate-500">Monthly revenue from non-cancelled bookings</p></div><div className="flex h-56 items-end gap-3 border-b border-slate-100 px-2">{months.map((month, index) => <div key={`${month.label}-${index}`} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><span className="text-[10px] font-semibold text-slate-400">{month.value ? formatUsd(month.value) : "—"}</span><motion.div initial={{ height: 0 }} animate={{ height: `${Math.max(4, month.value / maxRevenue * 72)}%` }} transition={{ duration: 0.5, delay: index * 0.05 }} className="w-full max-w-12 rounded-t-lg bg-gradient-to-t from-orange-600 to-amber-400" /><span className="pb-2 text-xs font-medium text-slate-500">{month.label}</span></div>)}</div></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2"><h2 className="font-extrabold">Hali / Booking Status</h2><p className="mt-1 text-sm text-slate-500">Status breakdown</p><div className="mt-5 space-y-4">{statusNames.map((status) => { const count = bookings.filter((booking) => booking.status === status).length; const percent = bookings.length ? count / bookings.length * 100 : 0; return <div key={status}><div className="mb-1.5 flex justify-between text-sm"><span className="font-semibold capitalize text-slate-700">{status}</span><span className="text-slate-500">{count}</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${statusColors[status]}`} style={{ width: `${percent}%` }} /></div></div>; })}</div></section>
    </div>
    <div className="grid gap-6 xl:grid-cols-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2"><h2 className="font-extrabold">Maeneo maarufu / Top Destinations</h2><div className="mt-5 space-y-4">{destinations.map((destination) => <div key={destination.id}><div className="mb-1.5 flex justify-between gap-3 text-sm"><span className="truncate font-semibold text-slate-700">{destination.label}</span><span className="text-slate-500">{destination.count}</span></div><div className="h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-orange-500" style={{ width: `${destination.count / maxDestination * 100}%` }} /></div></div>)}</div></section>
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-3"><div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="font-extrabold">Bookings za Karibuni / Recent</h2><p className="mt-1 text-xs text-slate-500">Latest guest reservations</p></div><button onClick={onOpenBookings} className="text-sm font-bold text-orange-600 hover:text-orange-700">See all</button></div>{bookings.length ? <div className="divide-y divide-slate-100">{bookings.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5).map((booking) => <div key={booking.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange-100 font-black text-orange-700">{booking.fullName.charAt(0).toUpperCase()}</span><div className="min-w-32 flex-1"><p className="text-sm font-bold text-slate-900">{booking.fullName}</p><p className="text-xs text-slate-500">{DEST_LABELS[booking.destination]} · {formatDate(booking.date)}</p></div><div className="flex items-center gap-3"><span className="text-sm font-extrabold">{formatUsd(booking.totalUsd)}</span><StatusBadge status={booking.status} /><a title="WhatsApp guest" href={`https://wa.me/${booking.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="rounded-lg bg-emerald-50 p-2 text-emerald-700 hover:bg-emerald-100"><MessageCircle className="h-4 w-4" /></a></div></div>)}</div> : <p className="px-5 py-10 text-center text-sm text-slate-500">Hakuna bookings bado / No bookings yet</p>}</section>
    </div>
    <div className="flex items-center gap-2 text-xs text-slate-400"><MapPin className="h-3.5 w-3.5" /> Zanzibar3D local booking analytics</div>
  </div>;
}
