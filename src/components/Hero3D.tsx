import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Star,
  Sun,
  Sunset,
  Video,
  Camera,
  Compass,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  useLang,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "../contexts/LanguageContext";
import LanguageSelector from "./LanguageSelector";

type CategoryTab = "beaches" | "culture" | "nature";

interface SceneMedia {
  videoUrl: string;
  dayPhoto: string;
  sunsetPhoto: string;
  insetPhoto: string;
  coords: string;
}

const REALITY_SCENES: Record<CategoryTab, SceneMedia> = {
  beaches: {
    videoUrl:
      "https://videos.pexels.com/video-files/30045513/12888525_3840_2160_30fps.mp4",
    dayPhoto:
      "https://images.pexels.com/photos/29889182/pexels-photo-29889182.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    sunsetPhoto:
      "https://images.pexels.com/photos/7433811/pexels-photo-7433811.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    insetPhoto:
      "https://images.pexels.com/photos/14260224/pexels-photo-14260224.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    coords: "5.7263° S, 39.2987° E • Nungwi",
  },
  culture: {
    videoUrl:
      "https://videos.pexels.com/video-files/30046168/12888640_3840_2160_30fps.mp4",
    dayPhoto:
      "https://images.pexels.com/photos/17732689/pexels-photo-17732689.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    sunsetPhoto:
      "https://images.pexels.com/photos/34678339/pexels-photo-34678339.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    insetPhoto:
      "https://images.pexels.com/photos/21618974/pexels-photo-21618974.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    coords: "6.1622° S, 39.1921° E • Stone Town",
  },
  nature: {
    videoUrl:
      "https://videos.pexels.com/video-files/6168544/6168544-uhd_3840_2160_30fps.mp4",
    dayPhoto:
      "https://images.pexels.com/photos/40437674/pexels-photo-40437674.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    sunsetPhoto:
      "https://images.pexels.com/photos/15505785/pexels-photo-15505785.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    insetPhoto:
      "https://images.pexels.com/photos/27920721/pexels-photo-27920721.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    coords: "6.2681° S, 39.4139° E • Jozani & Paje",
  },
};

const tabData: Array<{
  id: CategoryTab;
  key: "beaches" | "culture" | "nature";
  descKey: "beachesDesc" | "cultureDesc" | "natureDesc";
}> = [
  { id: "beaches", key: "beaches", descKey: "beachesDesc" },
  { id: "culture", key: "culture", descKey: "cultureDesc" },
  { id: "nature", key: "nature", descKey: "natureDesc" },
];

export default function Hero3D() {
  const { tr } = useLang();
  const [activeTab, setActiveTab] = useState<CategoryTab>("beaches");
  const [isSunset, setIsSunset] = useState(false);
  const [mediaMode, setMediaMode] = useState<"video" | "photo">("video");
  const hero = tr.hero;

  // Interactive 3D Spatial Tilt Physics
  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], ["15%", "85%"]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["15%", "85%"]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentScene = REALITY_SCENES[activeTab];
  const activePhoto = isSunset ? currentScene.sunsetPhoto : currentScene.dayPhoto;

  const hotspots: Array<{
    tab: CategoryTab;
    label: string;
    top: string;
    left: string;
    dotColor: string;
  }> = [
    {
      tab: "beaches",
      label: hero.hotspotNungwi,
      top: "24%",
      left: "64%",
      dotColor: "bg-cyan-400",
    },
    {
      tab: "culture",
      label: hero.hotspotStoneTown,
      top: "52%",
      left: "26%",
      dotColor: "bg-orange-400",
    },
    {
      tab: "nature",
      label: hero.hotspotJozani,
      top: "64%",
      left: "68%",
      dotColor: "bg-emerald-400",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-center pt-24 pb-16"
    >
      {/* Real Full-Bleed Zanzibar Ocean / Sunset Reality Backdrop */}
      <div className="absolute inset-0">
        <img
          src={
            isSunset
              ? "https://images.pexels.com/photos/34678339/pexels-photo-34678339.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              : "https://images.pexels.com/photos/36468248/pexels-photo-36468248.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
          }
          alt="Zanzibar Coastline"
          className="w-full h-full object-cover scale-105 transition-all duration-1000"
        />
        <div
          className={`absolute inset-0 transition-colors duration-700 ${
            isSunset
              ? "bg-gradient-to-br from-slate-950/90 via-orange-950/80 to-slate-950/90"
              : "bg-gradient-to-br from-slate-950/88 via-cyan-950/78 to-slate-950/88"
          }`}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Hero Copy + Book CTA + Option B (Language) + WhatsApp */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-amber-200">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
                <span>{hero.welcome}</span>
              </div>

              <a
                href={buildWhatsAppUrl("Habari Zanzibar3D! Ningependa kupata maelezo ya safari ya Zanzibar.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-xs font-bold text-emerald-200 backdrop-blur-md transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-cyan-300">
                {hero.titleHighlight}
              </span>{" "}
              <span>{hero.titleRest}</span>
            </h1>

            <p className="text-slate-200/90 text-base sm:text-lg leading-relaxed max-w-xl">
              {hero.subtitle}
            </p>

            {/* Primary & Secondary Options: Option A = Book Safari, Option B = Choose Different Language */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href="#book"
                className="px-7 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-500/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5"
              >
                <span>{hero.bookNow}</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </a>

              {/* Option B: Choose Different Language */}
              <LanguageSelector variant="hero" />
            </div>

            {/* Interactive Category Selector synced with Real 3D Zanzibar Scenes */}
            <div className="pt-4 space-y-3">
              <div className="grid grid-cols-3 gap-2.5">
                {tabData.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`p-3.5 rounded-xl text-start transition-all border backdrop-blur-md ${
                        isActive
                          ? "bg-white/20 text-white border-orange-400/80 shadow-lg shadow-orange-500/15"
                          : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border-white/10"
                      }`}
                    >
                      <div className="font-bold text-sm">{hero[tab.key]}</div>
                      <div className="text-[11px] text-slate-200/80 mt-0.5 line-clamp-2">
                        {hero[tab.descKey]}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 bg-white/10 rounded-2xl border border-white/15 backdrop-blur-md flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-500/25 border border-orange-400/40 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-orange-300" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                      {hero.location}
                    </div>
                    <div className="text-white text-sm font-medium">{hero.locationValue}</div>
                  </div>
                </div>
                <a
                  href="#destinations"
                  className="text-xs font-bold text-cyan-300 hover:text-cyan-200 underline underline-offset-4 shrink-0"
                >
                  {tr.nav.destinations}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Spatial Reality Stage (Real 4K Video & Real Zanzibar Photos) */}
          <div className="lg:col-span-6">
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{ perspective: 1300 }}
              className="relative py-3 sm:px-3"
            >
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative h-[430px] sm:h-[510px] lg:h-[550px] w-full rounded-3xl border border-white/25 bg-slate-900 shadow-[0_30px_80px_rgba(0,0,0,0.65)] overflow-visible"
              >
                {/* Base Layer (translateZ 0): Real 4K Zanzibar Aerial Video / Real High-Res Photography */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden">
                  {mediaMode === "video" && !isSunset ? (
                    <video
                      key={currentScene.videoUrl}
                      src={currentScene.videoUrl}
                      poster={activePhoto}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover scale-105"
                    />
                  ) : (
                    <img
                      key={activePhoto}
                      src={activePhoto}
                      alt={hero[activeTab]}
                      className="w-full h-full object-cover scale-105 transition-all duration-700"
                    />
                  )}

                  {/* Subtle Cinematic Vignette */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isSunset
                        ? "bg-gradient-to-t from-slate-950/75 via-orange-950/15 to-slate-950/35"
                        : "bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/30"
                    }`}
                  />

                  {/* Dynamic 3D Specular Light Glare */}
                  <motion.div
                    style={{
                      background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.18), transparent 55%)`,
                    }}
                    className="absolute inset-0 pointer-events-none"
                  />
                </div>

                {/* Top Controls Floating in 3D Depth (translateZ 42px) */}
                <div
                  style={{ transform: "translateZ(42px)" }}
                  className="absolute top-4 inset-x-4 z-20 flex flex-wrap items-center justify-between gap-2"
                >
                  {/* 4K Video / Photo Reality Mode Switcher */}
                  <div className="inline-flex items-center p-1 rounded-full bg-slate-950/80 border border-white/20 backdrop-blur-md shadow-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setMediaMode("video");
                        setIsSunset(false);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        mediaMode === "video" && !isSunset
                          ? "bg-emerald-500 text-white shadow"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>4K Live</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMediaMode("photo")}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        mediaMode === "photo" || isSunset
                          ? "bg-cyan-500 text-white shadow"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>HD Photo</span>
                    </button>
                  </div>

                  {/* Daylight / Sunset Switcher */}
                  <div className="inline-flex items-center p-1 rounded-full bg-slate-950/80 border border-white/20 backdrop-blur-md shadow-lg">
                    <button
                      type="button"
                      onClick={() => setIsSunset(false)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        !isSunset
                          ? "bg-cyan-500 text-white shadow"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" />
                      <span>{tr.extra.heroDayMode}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSunset(true);
                        setMediaMode("photo");
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        isSunset
                          ? "bg-orange-500 text-white shadow"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      <Sunset className="w-3.5 h-3.5" />
                      <span>{tr.extra.heroSunsetMode}</span>
                    </button>
                  </div>
                </div>

                {/* Mid 3D Layer (translateZ 50px): Interactive Real Hotspot Markers */}
                <div
                  style={{ transform: "translateZ(50px)" }}
                  className="absolute inset-0 z-10 pointer-events-none"
                >
                  {hotspots.map((spot) => {
                    const isSelected = activeTab === spot.tab;
                    return (
                      <button
                        key={spot.tab}
                        type="button"
                        onClick={() => setActiveTab(spot.tab)}
                        style={{ top: spot.top, left: spot.left }}
                        className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-xl backdrop-blur-md ${
                          isSelected
                            ? "bg-orange-500 text-white scale-110 ring-4 ring-white/35"
                            : "bg-slate-950/80 text-white/95 border border-white/25 hover:scale-105"
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${spot.dotColor} ${
                            isSelected ? "animate-ping" : ""
                          }`}
                        />
                        <span>{spot.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Foreground Floating 3D Reality Lens Card (translateZ 75px) */}
                <div
                  style={{ transform: "translateZ(75px)" }}
                  className="hidden sm:flex absolute -bottom-5 -start-5 z-30 w-60 p-2.5 rounded-2xl bg-slate-950/90 border border-white/25 backdrop-blur-xl shadow-2xl items-center gap-3"
                >
                  <img
                    src={currentScene.insetPhoto}
                    alt={hero.hotspotDhow}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/20"
                  />
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      <Sparkles className="w-3 h-3" />
                      <span>Real Zanzibar 3D</span>
                    </div>
                    <div className="text-xs font-bold text-white truncate mt-0.5">
                      {hero[activeTab]}
                    </div>
                    <div className="text-[10px] text-cyan-300 font-mono truncate mt-0.5">
                      {currentScene.coords}
                    </div>
                  </div>
                </div>

                {/* Bottom Hint Pill Floating in 3D Depth (translateZ 45px) */}
                <div
                  style={{ transform: "translateZ(45px)" }}
                  className="absolute bottom-4 end-4 start-4 sm:start-auto z-20 flex justify-center sm:justify-end pointer-events-none"
                >
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-white/20 text-[11px] font-medium text-slate-200 backdrop-blur-md shadow-lg">
                    <Compass className="w-3.5 h-3.5 text-cyan-400 shrink-0 animate-spin" style={{ animationDuration: "10s" }} />
                    <span className="truncate">{hero.exploreHint}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
