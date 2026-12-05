import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Sailboat,
  DoorOpen,
  Sparkles,
  ArrowUpRight,
  MapPin,
  ZoomIn,
  ZoomOut,
  Camera,
  MessageCircle,
} from "lucide-react";
import {
  DestinationId,
  useLang,
  buildWhatsAppUrl,
} from "../contexts/LanguageContext";

type ArtifactKey = "dhow" | "door" | "spices";

interface RealArtifactMedia {
  angles: Array<{
    url: string;
    label: string;
  }>;
  gps: string;
}

const REAL_ARTIFACT_MEDIA: Record<ArtifactKey, RealArtifactMedia> = {
  dhow: {
    gps: "Nungwi Coast • 5.7263° S, 39.2987° E",
    angles: [
      {
        url: "https://images.pexels.com/photos/14260224/pexels-photo-14260224.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        label: "Nungwi Sail",
      },
      {
        url: "https://images.pexels.com/photos/5859000/pexels-photo-5859000.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        label: "Zanzibar Crew",
      },
      {
        url: "https://images.pexels.com/photos/7433811/pexels-photo-7433811.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        label: "Sunset Dhow",
      },
    ],
  },
  door: {
    gps: "Stone Town UNESCO • 6.1622° S, 39.1921° E",
    angles: [
      {
        url: "https://images.pexels.com/photos/14053026/pexels-photo-14053026.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        label: "Carved Door",
      },
      {
        url: "https://images.pexels.com/photos/7292744/pexels-photo-7292744.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        label: "Coral Alleys",
      },
      {
        url: "https://images.pexels.com/photos/13675824/pexels-photo-13675824.png?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        label: "Stone Town",
      },
    ],
  },
  spices: {
    gps: "Kizimbani Farms • 6.0833° S, 39.2500° E",
    angles: [
      {
        url: "https://images.pexels.com/photos/39367487/pexels-photo-39367487.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        label: "Fresh Nutmeg",
      },
      {
        url: "https://images.pexels.com/photos/29172134/pexels-photo-29172134.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        label: "Island Spices",
      },
      {
        url: "https://images.pexels.com/photos/5060288/pexels-photo-5060288.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        label: "Cinnamon Bark",
      },
    ],
  },
};

export default function Artifact3DExplorer() {
  const { tr, selectDestinationForBooking } = useLang();
  const content = tr.extra.artifacts3d;
  const [selected, setSelected] = useState<ArtifactKey>("dhow");
  const [angleIndex, setAngleIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  // Interactive 3D Spatial Depth Tilt
  const cardRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 150, damping: 20 });
  const sy = useSpring(my, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [11, -11]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-13, 13]);
  const glareX = useTransform(sx, [-0.5, 0.5], ["10%", "90%"]);
  const glareY = useTransform(sy, [-0.5, 0.5], ["10%", "90%"]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const tabs: Array<{
    key: ArtifactKey;
    Icon: typeof Sailboat;
    destId: DestinationId;
    accent: string;
  }> = [
    { key: "dhow", Icon: Sailboat, destId: "nungwi", accent: "from-cyan-500 to-blue-600" },
    { key: "door", Icon: DoorOpen, destId: "stonetown", accent: "from-amber-500 to-orange-600" },
    { key: "spices", Icon: Sparkles, destId: "stonetown", accent: "from-emerald-500 to-teal-600" },
  ];

  const activeMeta = content.items[selected];
  const activeTabConfig = tabs.find((t) => t.key === selected) || tabs[0];
  const media = REAL_ARTIFACT_MEDIA[selected];
  const currentAngle = media.angles[angleIndex] || media.angles[0];

  const handleSelectArtifact = (key: ArtifactKey) => {
    setSelected(key);
    setAngleIndex(0);
    setZoomed(false);
  };

  return (
    <section id="artifacts3d" className="py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-1/3 w-96 h-96 rounded-full bg-orange-500/15 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-cyan-500/15 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 space-y-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/15 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5" />
            {content.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            {content.title}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg">
            {content.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Selector Cards */}
          <div className="lg:col-span-5 space-y-4">
            {tabs.map((tab) => {
              const item = content.items[tab.key];
              const isActive = selected === tab.key;
              const thumb = REAL_ARTIFACT_MEDIA[tab.key].angles[0].url;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleSelectArtifact(tab.key)}
                  className={`w-full text-start p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                    isActive
                      ? "bg-white/10 border-orange-400/60 shadow-xl shadow-orange-500/10"
                      : "bg-white/[0.03] border-white/10 hover:bg-white/[0.07]"
                  }`}
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-white/20">
                    <img
                      src={thumb}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className={`absolute bottom-1 end-1 w-6 h-6 rounded-lg bg-gradient-to-br ${tab.accent} flex items-center justify-center shadow`}
                    >
                      <tab.Icon className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-semibold text-amber-300/90 uppercase tracking-wider">
                      {item.subtitle}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mt-0.5 truncate">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                      <span className="truncate">{item.origin}</span>
                    </div>
                  </div>
                </button>
              );
            })}

            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/60 border border-white/10 space-y-4">
              <p className="text-slate-300 text-sm leading-relaxed">{activeMeta.desc}</p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => selectDestinationForBooking(activeTabConfig.destId)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold transition-all shadow-lg shadow-orange-500/25"
                >
                  <span>{content.bookRelated}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Habari! Ningependa maelezo zaidi kuhusu ziara ya: ${activeMeta.title} (${activeMeta.origin}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-all shadow-lg shadow-emerald-600/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Photorealistic Reality Stage */}
          <div className="lg:col-span-7">
            <div
              ref={cardRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{ perspective: 1300 }}
              className="py-2 sm:px-2"
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative h-[430px] sm:h-[490px] rounded-3xl border border-white/20 bg-slate-900 shadow-[0_30px_80px_rgba(0,0,0,0.7)] overflow-visible"
              >
                {/* Main Real High-Res Zanzibar Photography Layer */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden">
                  <img
                    key={currentAngle.url}
                    src={currentAngle.url}
                    alt={activeMeta.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      zoomed ? "scale-125" : "scale-105"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-slate-950/35" />

                  {/* Dynamic 3D Specular Light Sheen */}
                  <motion.div
                    style={{
                      background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.2), transparent 55%)`,
                    }}
                    className="absolute inset-0 pointer-events-none"
                  />
                </div>

                {/* Top Floating 3D Badge & HD Zoom Button (translateZ 45px) */}
                <div
                  style={{ transform: "translateZ(45px)" }}
                  className="absolute top-4 inset-x-4 z-20 flex items-center justify-between gap-3"
                >
                  <div className="px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-xs font-bold text-amber-300 shadow-lg">
                    📍 {media.gps}
                  </div>

                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-950/80 hover:bg-orange-500 border border-white/20 text-xs font-bold text-white backdrop-blur-md transition-colors shadow-lg"
                  >
                    {zoomed ? (
                      <>
                        <ZoomOut className="w-3.5 h-3.5" />
                        <span>1x</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>HD Zoom</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Floating 3D Multi-Angle Reality Thumbnails (translateZ 65px) */}
                <div
                  style={{ transform: "translateZ(65px)" }}
                  className="absolute bottom-14 inset-x-4 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
                >
                  <div className="max-w-sm">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-orange-400">
                      {activeMeta.subtitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white drop-shadow">
                      {activeMeta.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 bg-slate-950/80 p-1.5 rounded-2xl border border-white/20 backdrop-blur-xl self-start sm:self-auto shadow-2xl">
                    {media.angles.map((ang, idx) => {
                      const active = idx === angleIndex;
                      return (
                        <button
                          key={ang.url}
                          type="button"
                          onClick={() => setAngleIndex(idx)}
                          className={`relative w-14 h-12 rounded-xl overflow-hidden border-2 transition-all ${
                            active
                              ? "border-orange-400 scale-105 shadow-md"
                              : "border-transparent opacity-70 hover:opacity-100"
                          }`}
                          title={ang.label}
                        >
                          <img
                            src={ang.url}
                            alt={ang.label}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Hint Pill */}
                <div
                  style={{ transform: "translateZ(35px)" }}
                  className="absolute bottom-3.5 inset-x-4 z-20 flex justify-center pointer-events-none"
                >
                  <span className="text-[11px] text-slate-300/90 font-medium">
                    {content.rotateHint}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
