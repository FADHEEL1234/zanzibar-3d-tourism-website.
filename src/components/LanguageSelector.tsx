import { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { LANGUAGES, useLang } from "../contexts/LanguageContext";

interface LanguageSelectorProps {
  variant?: "navbar" | "hero" | "inline";
  onSelectComplete?: () => void;
}

export default function LanguageSelector({
  variant = "navbar",
  onSelectComplete,
}: LanguageSelectorProps) {
  const { lang, langMeta, setLang, tr } = useLang();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  if (variant === "inline") {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <Globe className="w-3.5 h-3.5 text-orange-500" />
          <span>{tr.langPicker.chooseTitle}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setLang(item.code);
                  onSelectComplete?.();
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                  active
                    ? "bg-orange-500 text-white border-orange-500 shadow-sm shadow-orange-500/30"
                    : "bg-slate-800/10 dark:bg-white/10 text-current border-current/15 hover:border-orange-400 hover:text-orange-500"
                }`}
              >
                <span className="text-sm leading-none">{item.flag}</span>
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const isHero = variant === "hero";

  return (
    <div ref={containerRef} className="relative inline-block text-start">
      {isHero ? (
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="listbox"
          className="w-full sm:w-auto px-7 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/25 rounded-xl backdrop-blur-md transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 shadow-lg"
        >
          <Globe className="w-5 h-5 text-cyan-300 shrink-0" />
          <span className="font-semibold">
            {tr.hero.chooseLangBtn}:{" "}
            <span className="text-amber-300">
              {langMeta.flag} {langMeta.name}
            </span>
          </span>
          <ChevronDown
            className={`w-4 h-4 text-white/80 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="listbox"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-slate-200 bg-white/90 hover:bg-orange-50 hover:border-orange-300 text-slate-700 text-sm font-semibold shadow-sm transition-all"
        >
          <Globe className="w-4 h-4 text-orange-500 shrink-0" />
          <span className="text-base leading-none">{langMeta.flag}</span>
          <span className="hidden sm:inline">{langMeta.name}</span>
          <span className="sm:hidden uppercase">{langMeta.code}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
              open ? "rotate-180 text-orange-500" : ""
            }`}
          />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            role="listbox"
            className={`absolute z-50 mt-2.5 w-72 rounded-2xl border shadow-2xl overflow-hidden ${
              isHero
                ? "left-0 sm:left-auto sm:right-0 bg-slate-900/95 border-white/20 text-white backdrop-blur-xl"
                : "end-0 bg-white border-slate-200/90 text-slate-800"
            }`}
          >
            <div
              className={`px-4 py-3 border-b ${
                isHero ? "border-white/10 bg-white/5" : "border-slate-100 bg-slate-50/80"
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-500">
                <Globe className="w-3.5 h-3.5" />
                <span>{tr.langPicker.chooseTitle}</span>
              </div>
              <p
                className={`text-xs mt-0.5 ${
                  isHero ? "text-slate-300" : "text-slate-500"
                }`}
              >
                {tr.langPicker.chooseSubtitle}
              </p>
            </div>

            <div className="p-1.5 max-h-80 overflow-y-auto">
              {LANGUAGES.map((item) => {
                const active = item.code === lang;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      setLang(item.code);
                      setOpen(false);
                      onSelectComplete?.();
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-start transition-colors ${
                      active
                        ? isHero
                          ? "bg-orange-500/25 text-white border border-orange-400/40"
                          : "bg-orange-50 text-orange-700 font-semibold"
                        : isHero
                        ? "hover:bg-white/10 text-slate-200"
                        : "hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xl leading-none shrink-0">{item.flag}</span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">{item.name}</div>
                        <div
                          className={`text-[11px] truncate ${
                            isHero ? "text-slate-400" : "text-slate-400"
                          }`}
                        >
                          {item.region}
                        </div>
                      </div>
                    </div>

                    {active && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-500 text-white shrink-0">
                        <Check className="w-3 h-3" />
                        {tr.langPicker.currentLabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
