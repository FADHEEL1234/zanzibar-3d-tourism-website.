import { useState, useMemo } from "react";
import {
  Calculator,
  CalendarDays,
  Users,
  Hotel,
  Check,
  Sparkles,
  ArrowRight,
  Coins,
} from "lucide-react";
import { CURRENCIES, DestinationId, useLang } from "../contexts/LanguageContext";

type TierKey = "bungalow" | "riad" | "villa";
type AddonKey = "safariBlue" | "mnemba" | "spiceCooking" | "jozaniWalk" | "sunsetTaarab";

const TIER_RATES_USD: Record<TierKey, number> = {
  bungalow: 85,
  riad: 155,
  villa: 320,
};

const ADDON_RATES_USD: Record<AddonKey, { price: number; dest: DestinationId }> = {
  safariBlue: { price: 65, dest: "paje" },
  mnemba: { price: 55, dest: "nungwi" },
  spiceCooking: { price: 40, dest: "stonetown" },
  jozaniWalk: { price: 35, dest: "jozani" },
  sunsetTaarab: { price: 45, dest: "kendwa" },
};

export default function TripPlanner() {
  const { tr, currency, setCurrency, formatPrice, applyCustomPlanToBooking } = useLang();
  const plan = tr.extra.planner;

  const [days, setDays] = useState(5);
  const [guests, setGuests] = useState(2);
  const [tier, setTier] = useState<TierKey>("riad");
  const [selectedAddons, setSelectedAddons] = useState<AddonKey[]>([
    "safariBlue",
    "spiceCooking",
    "sunsetTaarab",
  ]);

  const toggleAddon = (key: AddonKey) => {
    setSelectedAddons((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const { perPersonUsd, totalUsd } = useMemo(() => {
    const nights = Math.max(1, days - 1);
    const roomCount = Math.ceil(guests / 2);
    const stayTotalUsd = nights * TIER_RATES_USD[tier] * roomCount;
    const addonsPerPersonUsd = selectedAddons.reduce(
      (sum, key) => sum + ADDON_RATES_USD[key].price,
      0
    );
    const transfersUsd = 45 * roomCount;
    const computedTotal = stayTotalUsd + addonsPerPersonUsd * guests + transfersUsd;
    return {
      perPersonUsd: Math.round(computedTotal / guests),
      totalUsd: computedTotal,
    };
  }, [days, guests, tier, selectedAddons]);

  const itineraryDays = useMemo(() => {
    const highlights: string[] = [
      `${tr.destinations.items.stonetown.name} • VIP Airport Arrival`,
    ];
    selectedAddons.forEach((key) => {
      highlights.push(plan.addons[key]);
    });
    highlights.push(tr.destinations.items.nungwi.name);
    highlights.push(tr.destinations.items.paje.name);
    highlights.push(tr.destinations.items.prison.name);
    return highlights.slice(0, Math.min(days, 6));
  }, [days, selectedAddons, plan.addons, tr.destinations.items]);

  const handleApplyToBooking = () => {
    const firstAddon = selectedAddons[0];
    const suggestedDest: DestinationId = firstAddon
      ? ADDON_RATES_USD[firstAddon].dest
      : "nungwi";

    applyCustomPlanToBooking(
      {
        days,
        guests,
        tierName: plan.tiers[tier].name,
        activities: selectedAddons.map((k) => plan.addons[k]),
        totalFormatted: formatPrice(totalUsd),
      },
      suggestedDest
    );
  };

  return (
    <section id="planner" className="py-24 bg-slate-50 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5" />
              {plan.badge}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              {plan.title}
            </h2>
            <p className="text-slate-600 max-w-2xl text-base md:text-lg">
              {plan.subtitle}
            </p>
          </div>

          {/* Multi-Currency Selector */}
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm self-start">
            <Coins className="w-4 h-4 text-orange-500 ms-2 me-1 shrink-0" />
            {CURRENCIES.map((c) => {
              const active = currency === c.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c.code)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all ${
                    active
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {c.code}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Interactive Configurator */}
          <div className="lg:col-span-7 space-y-6">
            {/* Days & Travelers Controls */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm grid sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-orange-500" />
                    {plan.daysLabel}
                  </label>
                  <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-600 font-extrabold text-sm">
                    {days} {plan.daysUnit}
                  </span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={10}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                  <span>3 {plan.daysUnit}</span>
                  <span>10 {plan.daysUnit}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Users className="w-4 h-4 text-cyan-600" />
                    {plan.travelersLabel}
                  </label>
                  <span className="px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 font-extrabold text-sm">
                    {guests}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full accent-cyan-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                  <span>1</span>
                  <span>8</span>
                </div>
              </div>
            </div>

            {/* Stay Tier Selector */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Hotel className="w-5 h-5 text-orange-500" />
                {plan.stayTierLabel}
              </h3>

              <div className="grid sm:grid-cols-3 gap-3.5">
                {(["bungalow", "riad", "villa"] as TierKey[]).map((key) => {
                  const active = tier === key;
                  const meta = plan.tiers[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTier(key)}
                      className={`p-4 rounded-2xl border text-start transition-all flex flex-col justify-between gap-3 ${
                        active
                          ? "border-orange-500 bg-orange-50/60 ring-2 ring-orange-500/20"
                          : "border-slate-200 hover:border-orange-300 bg-white"
                      }`}
                    >
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{meta.name}</div>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                          {meta.desc}
                        </p>
                      </div>
                      <div className="text-sm font-extrabold text-orange-600">
                        {formatPrice(TIER_RATES_USD[key])}
                        <span className="text-[11px] font-normal text-slate-400"> / night</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Excursion Add-ons */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-600" />
                {plan.addonsLabel}
              </h3>

              <div className="space-y-2.5">
                {(Object.keys(ADDON_RATES_USD) as AddonKey[]).map((key) => {
                  const checked = selectedAddons.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleAddon(key)}
                      className={`w-full p-3.5 rounded-2xl border text-start transition-all flex items-center justify-between gap-3 ${
                        checked
                          ? "border-teal-500 bg-teal-50/50 text-slate-900"
                          : "border-slate-200 hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                            checked
                              ? "bg-teal-600 border-teal-600 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className="text-sm font-semibold truncate">
                          {plan.addons[key]}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-teal-700 shrink-0">
                        +{formatPrice(ADDON_RATES_USD[key].price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Itinerary & Price Summary Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-slate-900 text-white p-7 sm:p-8 shadow-2xl border border-slate-800 space-y-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  Zanzibar3D Smart Quote
                </div>
                <h3 className="text-xl font-extrabold mt-1">{plan.summaryTitle}</h3>
              </div>

              {/* Day-by-Day Preview */}
              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {plan.itineraryPreview}
                </div>
                <div className="space-y-2.5 max-h-60 overflow-y-auto pe-1">
                  {itineraryDays.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10 text-xs"
                    >
                      <span className="px-2 py-0.5 rounded-md bg-orange-500/20 text-orange-300 font-bold shrink-0">
                        {plan.dayPrefix} {idx + 1}
                      </span>
                      <span className="text-slate-200 font-medium leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="pt-5 border-t border-white/10 space-y-3">
                <div className="flex justify-between items-center text-sm text-slate-300">
                  <span>{plan.perPerson}</span>
                  <span className="font-bold text-white">{formatPrice(perPersonUsd)}</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm font-semibold text-slate-300">
                    {plan.estimatedTotal}
                  </span>
                  <span className="text-3xl font-extrabold text-amber-300">
                    {formatPrice(totalUsd)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleApplyToBooking}
                className="w-full py-4 px-6 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-lg shadow-orange-500/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>{plan.applyToBooking}</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
