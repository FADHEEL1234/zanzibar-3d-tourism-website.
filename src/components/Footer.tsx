import { useState } from "react";
import { Compass, MapPin, Mail, ArrowRight, Check, MessageCircle } from "lucide-react";
import {
  useLang,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "../contexts/LanguageContext";
import LanguageSelector from "./LanguageSelector";

const socials = [
  {
    name: "WhatsApp",
    href: buildWhatsAppUrl("Habari Zanzibar3D!"),
    label: "WA",
    external: true,
  },
  { name: "Instagram", href: "#home", label: "IG", external: false },
  { name: "X / Twitter", href: "#home", label: "X", external: false },
  { name: "TikTok", href: "#home", label: "TT", external: false },
];

export default function Footer() {
  const { tr } = useLang();
  const foot = tr.footer;
  const nav = tr.nav;
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const quickLinks = [
    { key: "home", label: nav.home, href: "#home" },
    { key: "destinations", label: nav.destinations, href: "#destinations" },
    { key: "gallery", label: nav.gallery, href: "#gallery" },
    { key: "about", label: nav.about, href: "#about" },
    { key: "book", label: nav.book, href: "#book" },
  ];

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1";

    try {
      const response = await fetch(`${apiUrl}/newsletter/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (!response.ok) {
        throw new Error("Subscription could not be saved");
      }

      setSubscribed(true);
      setEmail("");
    } catch (error) {
      console.error(error);
      alert("Sorry, we could not save your subscription. Please try again.");
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 via-teal-500 to-orange-500 flex items-center justify-center">
                <Compass className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                ZANZIBAR<span className="text-orange-400">3D</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {foot.desc}
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target={s.external ? "_blank" : undefined}
                  rel={s.external ? "noopener noreferrer" : undefined}
                  aria-label={s.name}
                  className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors text-xs font-bold ${
                    s.label === "WA"
                      ? "bg-emerald-600/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white"
                      : "bg-slate-900 border-slate-800 hover:bg-orange-500 hover:border-orange-500 hover:text-white"
                  }`}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 uppercase tracking-wider text-xs">
              {foot.quickLinks}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-orange-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 uppercase tracking-wider text-xs">
              {foot.contact}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                <span className="text-slate-400">Stone Town, Zanzibar, Tanzania</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MessageCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <a
                  href={buildWhatsAppUrl("Habari Zanzibar3D! Ningependa maelezo ya safari.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Mail className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                <span className="text-slate-400">info@zanzibartravel.co.tz</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 uppercase tracking-wider text-xs">
              {foot.newsletter}
            </h4>
            <p className="text-sm text-slate-400 mb-4">{foot.newsletterDesc}</p>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm font-semibold">
                <Check className="w-4 h-4" />
                <span>{foot.subscribedMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={foot.emailPlaceholder}
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="px-4 py-2.5 rounded-xl bg-orange-500 text-white font-medium hover:bg-orange-600 transition-colors shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="py-6 border-t border-slate-800/80 text-slate-300">
          <LanguageSelector variant="inline" />
        </div>

        <div className="border-t border-slate-800/80 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">{foot.copyright}</p>
          <div className="flex gap-6 text-xs text-slate-500">
            <a href="#home" className="hover:text-white transition-colors">
              {foot.privacy}
            </a>
            <a href="#home" className="hover:text-white transition-colors">
              {foot.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
