import { useState } from "react";
import { Menu, X, Compass, Mail, Phone, MapPin, MessageCircle, CalendarDays } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  useLang,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "../contexts/LanguageContext";
import LanguageSelector from "./LanguageSelector";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { tr } = useLang();

  const links = [
    { key: "home", label: tr.nav.home, href: "#home" },
    { key: "destinations", label: tr.nav.destinations, href: "#destinations" },
    { key: "artifacts3d", label: tr.extra.nav3D, href: "#artifacts3d" },
    { key: "planner", label: tr.extra.navPlanner, href: "#planner" },
    { key: "gallery", label: tr.nav.gallery, href: "#gallery" },
    { key: "about", label: tr.nav.about, href: "#about" },
  ];

  const whatsappHref = buildWhatsAppUrl(
    "Habari Zanzibar3D! Ningependa kupanga safari yangu ya Zanzibar."
  );

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-slate-200/70 backdrop-blur-xl bg-white/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3">
          <a href="#home" className="flex items-center gap-2.5 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-teal-500 to-orange-500 flex items-center justify-center shadow-md shadow-cyan-500/20">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-xl text-slate-900 tracking-tight">
              ZANZIBAR<span className="text-orange-500">3D</span>
            </span>
          </a>

          <div className="hidden xl:flex items-center gap-6 text-sm font-semibold text-slate-600">
            {links.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="hover:text-orange-500 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <LanguageSelector variant="navbar" />

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              title={`WhatsApp ${WHATSAPP_DISPLAY}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="hidden md:inline">{WHATSAPP_DISPLAY}</span>
              <span className="md:hidden">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => {
                window.history.pushState({}, "", "/login");
                window.dispatchEvent(new PopStateEvent("popstate"));
              }}
              className="hidden lg:inline-flex items-center px-4 py-2.5 rounded-full border border-slate-200 bg-white text-slate-700 text-sm font-bold hover:border-orange-300 hover:text-orange-600 transition-colors"
            >
              Sign in
            </button>

            <button
              type="button"
              onClick={() => {
                window.history.pushState({}, "", "/dashboard");
                window.dispatchEvent(new PopStateEvent("popstate"));
              }}
              className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border border-orange-200 bg-orange-50 text-orange-700 text-sm font-bold hover:border-orange-300 hover:bg-orange-100 transition-colors"
            >
              <CalendarDays className="h-4 w-4" />
              Booking status
            </button>

            <button
              type="button"
              onClick={() => {
                window.history.pushState({}, "", "/register");
                window.dispatchEvent(new PopStateEvent("popstate"));
              }}
              className="hidden xl:inline-flex items-center px-4 py-2.5 rounded-full border border-cyan-200 bg-cyan-50 text-cyan-700 text-sm font-bold hover:border-cyan-300 hover:bg-cyan-100 transition-colors"
            >
              Create account
            </button>

            <a
              href="#book"
              className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-orange-500 text-white text-sm font-bold hover:bg-orange-600 transition-colors shadow-md shadow-orange-500/25"
            >
              {tr.nav.bookNow}
            </a>

            <button
              type="button"
              aria-label="Toggle menu"
              className="xl:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              onClick={() => setOpen(!open)}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="xl:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl px-4 py-5 shadow-xl"
          >
            <div className="space-y-2">
              {links.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  className="block py-2.5 px-4 rounded-xl text-sm font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="grid sm:grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    window.history.pushState({}, "", "/login");
                    window.dispatchEvent(new PopStateEvent("popstate"));
                  }}
                  className="block text-center py-3 px-4 rounded-xl text-sm font-bold border border-slate-200 text-slate-700 hover:border-orange-300 hover:text-orange-600 transition-colors"
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    window.history.pushState({}, "", "/dashboard");
                    window.dispatchEvent(new PopStateEvent("popstate"));
                  }}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold border border-orange-200 bg-orange-50 text-orange-700 hover:border-orange-300 transition-colors"
                >
                  <CalendarDays className="h-4 w-4" />
                  Booking status
                </button>
                <a
                  href="#book"
                  onClick={() => setOpen(false)}
                  className="block text-center py-3 px-4 rounded-xl text-sm font-bold bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                >
                  {tr.nav.bookNow}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    window.history.pushState({}, "", "/register");
                    window.dispatchEvent(new PopStateEvent("popstate"));
                  }}
                  className="block text-center py-3 px-4 rounded-xl text-sm font-bold border border-cyan-200 bg-cyan-50 text-cyan-700 hover:border-cyan-300 transition-colors"
                >
                  Create account
                </button>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 text-slate-700">
              <LanguageSelector variant="inline" onSelectComplete={() => setOpen(false)} />
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 space-y-2.5 text-sm text-slate-600">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {tr.nav.contactLabel}
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-orange-500" />
                <span className="text-slate-600 text-xs">Stone Town, Zanzibar, Tanzania</span>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-emerald-700 hover:underline font-semibold"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span className="text-xs">WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-orange-500" />
                <span className="text-slate-600 text-xs">info@zanzibartravel.co.tz</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
