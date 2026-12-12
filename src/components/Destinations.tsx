import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Sun, Waves, Palmtree, Anchor, Users, ArrowUpRight, Coins } from "lucide-react";
import { CURRENCIES, DestinationId, useLang } from "../contexts/LanguageContext";

const destinationCards: Array<{
  id: DestinationId;
  regionKey: "north" | "south" | "west" | "stoneTown";
  image: string;
  rating: number;
  priceUsd: number;
  icons: Array<{ Icon: typeof Sun; color: string }>;
}> = [
  {
    id: "nungwi",
    regionKey: "north",
    image: "https://images.pexels.com/photos/29889182/pexels-photo-29889182.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.9,
    priceUsd: 120,
    icons: [
      { Icon: Sun, color: "text-amber-500" },
      { Icon: Waves, color: "text-cyan-500" },
      { Icon: Palmtree, color: "text-emerald-500" },
    ],
  },
  {
    id: "kendwa",
    regionKey: "north",
    image: "https://images.pexels.com/photos/5859089/pexels-photo-5859089.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.8,
    priceUsd: 110,
    icons: [
      { Icon: Waves, color: "text-cyan-500" },
      { Icon: Users, color: "text-pink-500" },
      { Icon: Anchor, color: "text-blue-500" },
    ],
  },
  {
    id: "paje",
    regionKey: "south",
    image: "https://images.pexels.com/photos/34231432/pexels-photo-34231432.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.8,
    priceUsd: 95,
    icons: [
      { Icon: Waves, color: "text-cyan-500" },
      { Icon: Palmtree, color: "text-emerald-500" },
      { Icon: Sun, color: "text-amber-500" },
    ],
  },
  {
    id: "stonetown",
    regionKey: "stoneTown",
    image: "https://images.pexels.com/photos/17732689/pexels-photo-17732689.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.9,
    priceUsd: 75,
    icons: [
      { Icon: MapPin, color: "text-orange-500" },
      { Icon: Users, color: "text-pink-500" },
      { Icon: Sun, color: "text-amber-500" },
    ],
  },
  {
    id: "jozani",
    regionKey: "south",
    image: "https://images.pexels.com/photos/1108115/pexels-photo-1108115.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.7,
    priceUsd: 55,
    icons: [
      { Icon: Palmtree, color: "text-emerald-500" },
      { Icon: Users, color: "text-pink-500" },
      { Icon: Sun, color: "text-amber-500" },
    ],
  },
  {
    id: "prison",
    regionKey: "stoneTown",
    image: "https://images.pexels.com/photos/27920721/pexels-photo-27920721.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    rating: 4.7,
    priceUsd: 65,
    icons: [
      { Icon: Anchor, color: "text-blue-500" },
      { Icon: Waves, color: "text-cyan-500" },
      { Icon: Sun, color: "text-amber-500" },
    ],
  },
];

export default function Destinations() {
  const { tr, currency, setCurrency, formatPrice, selectDestinationForBooking } = useLang();
  const dest = tr.destinations;

  const [destinationImages, setDestinationImages] = useState<Record<string, string>>({});

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
    fetch(`${apiUrl}/admin/images/?section=destination`)
      .then((response) => response.json())
      .then((payload) => {
        const mapping: Record<string, string> = {};
        for (const image of payload.images || []) {
          if (image.slug) mapping[image.slug] = image.image;
        }
        setDestinationImages(mapping);
      })
      .catch(() => undefined);
  }, []);

  return (
    <section id="destinations" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
            {dest.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            {dest.title}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
            {dest.subtitle}
          </p>

          <div className="pt-2 flex justify-center">
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-slate-100 border border-slate-200">
              <Coins className="w-3.5 h-3.5 text-orange-500 ms-2.5 me-1" />
              {CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => setCurrency(c.code)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    currency === c.code
                      ? "bg-white text-orange-600 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {c.code}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinationCards.map((d) => {
            const info = dest.items[d.id];
            return (
              <motion.div
                key={d.id}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl overflow-hidden border border-slate-200/80 bg-white shadow-sm hover:shadow-2xl transition-all flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={destinationImages[d.id] || d.image}
                    alt={info.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-transparent" />

                  <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full shadow">
                      {dest.regions[d.regionKey]}
                    </span>
                    <span className="px-2.5 py-1 bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-medium rounded-full">
                      {info.tag}
                    </span>
                  </div>

                  <div className="absolute top-4 end-4 flex gap-1.5">
                    {d.icons.map(({ Icon, color }, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm"
                      >
                        <Icon className={`w-4 h-4 ${color}`} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-3 mb-2.5">
                      <h3 className="text-xl font-bold text-slate-900">{info.name}</h3>
                      <div className="text-end shrink-0">
                        <span className="text-orange-600 font-extrabold text-base sm:text-lg">
                          {formatPrice(d.priceUsd)}
                        </span>
                        <div className="text-[11px] text-slate-400">{dest.perPerson}</div>
                      </div>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">
                      {info.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span key={star} className="text-sm">
                          {star <= Math.round(d.rating) ? "★" : "☆"}
                        </span>
                      ))}
                      <span className="ms-1 text-xs font-semibold text-slate-600">
                        {d.rating}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectDestinationForBooking(d.id)}
                      className="inline-flex items-center gap-1 text-sm font-bold text-orange-600 hover:text-orange-700 transition-colors"
                    >
                      <span>{dest.bookTour}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
