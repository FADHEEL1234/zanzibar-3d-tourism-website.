import { useState, useEffect } from "react";
import { Clock, Waves, Wind, ThermometerSun, Volume2, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { useLang } from "../contexts/LanguageContext";

export default function IslandPulse() {
  const { tr } = useLang();
  const guide = tr.extra.islandGuide;

  const [zanzibarTime, setZanzibarTime] = useState<string>("");
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Dar_es_Salaam",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setZanzibarTime(`${formatted} UTC+3`);
      } catch {
        setZanzibarTime("14:30 UTC+3");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const speakPhrase = (text: string, idx: number) => {
    setSpeakingIndex(idx);
    try {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "sw-TZ";
        utterance.rate = 0.9;
        utterance.onend = () => setSpeakingIndex(null);
        utterance.onerror = () => setSpeakingIndex(null);
        window.speechSynthesis.speak(utterance);
        setTimeout(() => setSpeakingIndex((curr) => (curr === idx ? null : curr)), 2500);
        return;
      }
    } catch {
      // fallback timeout
    }
    setTimeout(() => setSpeakingIndex(null), 1400);
  };

  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-bold uppercase tracking-wider">
            <Waves className="w-3.5 h-3.5" />
            {guide.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            {guide.title}
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
            {guide.subtitle}
          </p>
        </div>

        {/* Live Zanzibar Coastal Conditions Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-lg flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                {guide.localTime}
              </div>
              <div className="text-lg font-extrabold font-mono text-amber-300 mt-0.5">
                {zanzibarTime || "12:00:00 UTC+3"}
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-cyan-50/70 border border-cyan-200/80 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <ThermometerSun className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-cyan-800/70 font-bold">
                {guide.waterTemp}
              </div>
              <div className="text-lg font-extrabold text-slate-900 mt-0.5">
                28.4°C / 83°F
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200/80 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Waves className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wider text-blue-800/70 font-bold">
                {guide.tideTitle}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 truncate">
                {guide.tideStatus}
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-teal-50/70 border border-teal-200/80 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Wind className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wider text-teal-800/70 font-bold">
                {guide.windTitle}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 truncate">
                {guide.windStatus}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Swahili Travel Phrasebook */}
        <div className="rounded-3xl border border-orange-200/70 bg-gradient-to-br from-amber-50/60 via-white to-orange-50/50 p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/20 shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {guide.phrasebookTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  {guide.phrasebookSubtitle}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-orange-200 text-xs font-bold text-orange-600 self-start sm:self-auto">
              🇹🇿 Kiswahili • Unguja
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {guide.phrases.map((item, idx) => {
              const isPlaying = speakingIndex === idx;
              return (
                <motion.button
                  key={item.sw}
                  type="button"
                  whileHover={{ y: -3 }}
                  onClick={() => speakPhrase(item.sw, idx)}
                  className={`p-5 rounded-2xl border text-start transition-all flex flex-col justify-between gap-3 ${
                    isPlaying
                      ? "bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-500/25"
                      : "bg-white hover:border-orange-300 border-slate-200/80 text-slate-900 shadow-sm"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 w-full">
                    <div>
                      <div className="text-lg font-extrabold">{item.sw}</div>
                      <div
                        className={`text-xs font-mono mt-0.5 ${
                          isPlaying ? "text-amber-100" : "text-orange-600"
                        }`}
                      >
                        [{item.phonetic}]
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                        isPlaying
                          ? "bg-white/20 text-white animate-pulse"
                          : "bg-orange-50 text-orange-600"
                      }`}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      {guide.listenBtn}
                    </span>
                  </div>

                  <p
                    className={`text-xs leading-relaxed ${
                      isPlaying ? "text-white/90" : "text-slate-600"
                    }`}
                  >
                    {item.meaning}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
