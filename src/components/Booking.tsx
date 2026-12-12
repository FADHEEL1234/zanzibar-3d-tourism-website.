import { useState, useEffect } from "react";
import {
  Calendar,
  MapPin,
  Plane,
  Users,
  Clock,
  CheckCircle,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import {
  DestinationId,
  useLang,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "../contexts/LanguageContext";

const destinationKeys: DestinationId[] = [
  "nungwi",
  "kendwa",
  "paje",
  "stonetown",
  "jozani",
  "prison",
];

export default function Booking() {
  const { tr, selectedBookingDest, customPlan } = useLang();
  const book = tr.booking;
  const destItems = tr.destinations.items;

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    destination: "" as DestinationId | "",
    date: "",
    guests: 2,
  });

  useEffect(() => {
    if (selectedBookingDest) {
      setFormData((prev) => ({ ...prev, destination: selectedBookingDest }));
      setSubmitted(false);
    }
  }, [selectedBookingDest]);

  useEffect(() => {
    if (customPlan) {
      setFormData((prev) => ({ ...prev, guests: customPlan.guests }));
      setSubmitted(false);
    }
  }, [customPlan]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";

    try {
      const response = await fetch(`${apiUrl}/bookings/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: formData.fullName,
          email: formData.email,
          destination_slug: formData.destination,
          travel_date: formData.date,
          guests: formData.guests,
          package_name: customPlan?.tierName || "",
          activities: customPlan?.activities || [],
        }),
      });

      if (!response.ok) {
        let message = "Booking could not be submitted";
        try {
          const errorData = await response.json();
          const firstError = Object.values(errorData).flat()[0];
          if (typeof firstError === "string") message = firstError;
          if (typeof errorData.detail === "string") message = errorData.detail;
        } catch {
          // Keep the fallback message when the server has no JSON response.
        }
        throw new Error(message);
      }

      setSubmitted(true);
    } catch (error) {
      console.error(error);
      const message = error instanceof Error ? error.message : "Please try again or contact us on WhatsApp.";
      alert(`${message} Please try again or contact us on WhatsApp.`);
    }
  };

  const composeWhatsAppBookingUrl = () => {
    const destLabel = formData.destination
      ? destItems[formData.destination].name
      : "Zanzibar Safari";
    const lines = [
      `Habari Zanzibar3D! 👋`,
      formData.fullName ? `Jina / Name: ${formData.fullName}` : "",
      `Kivutio / Destination: ${destLabel}`,
      formData.date ? `Tarehe / Date: ${formData.date}` : "",
      `Wageni / Guests: ${formData.guests}`,
      customPlan
        ? `Mpango / Package: ${customPlan.tierName} (${customPlan.days} ${tr.extra.planner.daysUnit}) - ${customPlan.totalFormatted}`
        : "",
    ].filter(Boolean);

    return buildWhatsAppUrl(lines.join("\n"));
  };

  const steps = [
    { step: 1, label: book.destination, icon: MapPin },
    { step: 2, label: book.date, icon: Calendar },
    { step: 3, label: book.guests, icon: Users },
    { step: 4, label: book.submit, icon: CheckCircle },
  ];

  return (
    <section id="book" className="py-24 bg-gradient-to-b from-orange-50/70 to-amber-50/40 border-t border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            {book.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            {book.title}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
            {book.subtitle}
          </p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="flex flex-wrap justify-center gap-2">
            {steps.map((s) => (
              <div
                key={s.step}
                className="flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white border border-orange-200/80 text-slate-700 shadow-sm"
              >
                <div className="w-6 h-6 rounded-full flex items-center justify-center bg-orange-100 text-orange-600">
                  <s.icon className="w-3.5 h-3.5" />
                </div>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {submitted ? (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl border border-emerald-200 p-8 md:p-12 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle className="w-9 h-9" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">{book.successTitle}</h3>
            <p className="text-slate-600 max-w-lg mx-auto">{book.successDesc}</p>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-sm text-slate-700 inline-flex flex-wrap justify-center gap-4">
              {formData.destination && (
                <span className="font-semibold text-orange-600">
                  📍 {destItems[formData.destination].name}
                </span>
              )}
              {formData.date && <span>📅 {formData.date}</span>}
              <span>👥 {formData.guests}</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={composeWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-600/25 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
              >
                {book.bookAnother}
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl border border-orange-100 p-7 sm:p-10 md:p-12 space-y-6"
          >
            {customPlan && (
              <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-teal-700">
                    ✓ {customPlan.tierName} • {customPlan.days} {tr.extra.planner.daysUnit}
                  </div>
                  {customPlan.activities.length > 0 && (
                    <div className="text-xs text-slate-600 line-clamp-2">
                      {customPlan.activities.join(" • ")}
                    </div>
                  )}
                </div>
                <div className="text-base font-extrabold text-teal-800 shrink-0">
                  {customPlan.totalFormatted}
                </div>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">{book.fullName}</label>
                <input
                  type="text"
                  required
                  placeholder={book.fullNamePlaceholder}
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">{book.email}</label>
                <input
                  type="email"
                  required
                  placeholder={book.emailPlaceholder}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">{book.destination}</label>
                <select
                  required
                  value={formData.destination}
                  onChange={(e) =>
                    setFormData({ ...formData, destination: e.target.value as DestinationId })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all bg-white"
                >
                  <option value="">{book.choosePlaceholder}</option>
                  {destinationKeys.map((key) => (
                    <option key={key} value={key}>
                      {destItems[key].name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">{book.date}</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">{book.guests}</label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, guests: Math.max(1, formData.guests - 1) })
                  }
                  className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-orange-50 hover:text-orange-600 font-bold transition-colors"
                >
                  −
                </button>
                <span className="text-lg font-extrabold text-slate-900 w-8 text-center">
                  {formData.guests}
                </span>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, guests: formData.guests + 1 })}
                  className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-orange-50 hover:text-orange-600 font-bold transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3.5 pt-2">
              <div className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-100 bg-slate-50">
                <Plane className="w-5 h-5 text-orange-500 shrink-0" />
                <div>
                  <p className="text-[11px] text-slate-500 uppercase tracking-wider">
                    {book.transport}
                  </p>
                  <p className="text-sm font-bold text-slate-900">{book.transportValue}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-100 bg-slate-50">
                <Clock className="w-5 h-5 text-orange-500 shrink-0" />
                <div>
                  <p className="text-[11px] text-slate-500 uppercase tracking-wider">
                    {book.duration}
                  </p>
                  <p className="text-sm font-bold text-slate-900">{book.durationValue}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-100 bg-slate-50">
                <Users className="w-5 h-5 text-orange-500 shrink-0" />
                <div>
                  <p className="text-[11px] text-slate-500 uppercase tracking-wider">
                    {book.group}
                  </p>
                  <p className="text-sm font-bold text-slate-900">{book.groupValue}</p>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <button
                type="submit"
                className="w-full py-4 px-5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-500/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5 shrink-0" />
                <span>{book.submit}</span>
              </button>

              <a
                href={composeWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>WhatsApp {WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
