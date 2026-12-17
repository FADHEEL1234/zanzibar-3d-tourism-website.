import { useState } from "react";
import { MessageCircle, X, Send, Sparkles, Compass, PhoneCall } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  useLang,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "../contexts/LanguageContext";
import { useAdminStore } from "../contexts/AdminStoreContext";

interface ChatMessage {
  id: number;
  sender: "bot" | "user";
  text: string;
}

export default function TravelConcierge() {
  const { tr } = useLang();
  const c = tr.extra.concierge;
  const { addInquiry } = useAdminStore();

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const whatsappHref = buildWhatsAppUrl(
    "Habari Zanzibar3D! Nahitaji msaada wa kupanga safari ya Zanzibar."
  );

  const quickItems = [
    c.quickPrompts.visa,
    c.quickPrompts.bestTime,
    c.quickPrompts.beaches,
    c.quickPrompts.spices,
  ];

  const handleQuickPrompt = (q: string, a: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: "user", text: q },
      { id: Date.now() + 1, sender: "bot", text: a },
    ]);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    let reply = c.fallbackAnswer;

    if (
      lower.includes("whatsapp") ||
      lower.includes("simu") ||
      lower.includes("phone") ||
      lower.includes("namba") ||
      lower.includes("contact")
    ) {
      reply = `WhatsApp: ${WHATSAPP_DISPLAY}`;
    } else if (
      lower.includes("visa") ||
      lower.includes("viza") ||
      lower.includes("insur") ||
      lower.includes("تأشيرة")
    ) {
      reply = c.quickPrompts.visa.a;
    } else if (
      lower.includes("beach") ||
      lower.includes("ufukwe") ||
      lower.includes("nungwi") ||
      lower.includes("paje") ||
      lower.includes("kendwa") ||
      lower.includes("plage") ||
      lower.includes("شاطئ")
    ) {
      reply = c.quickPrompts.beaches.a;
    } else if (
      lower.includes("spice") ||
      lower.includes("viungo") ||
      lower.includes("karafuu") ||
      lower.includes("épice") ||
      lower.includes("توابل")
    ) {
      reply = c.quickPrompts.spices.a;
    } else if (
      lower.includes("weather") ||
      lower.includes("time") ||
      lower.includes("month") ||
      lower.includes("hewa") ||
      lower.includes("wakati") ||
      lower.includes("طقس")
    ) {
      reply = c.quickPrompts.bestTime.a;
    }

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: "user", text: trimmed },
      { id: Date.now() + 1, sender: "bot", text: reply },
    ]);
    setInput("");

    // Log the inquiry to the admin store
    void addInquiry({ message: trimmed, language: document.documentElement.lang || "sw" }).catch(() => undefined);
  };

  return (
    <div className="fixed bottom-5 end-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="mb-3 w-[340px] sm:w-[385px] rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[550px]"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center shrink-0 shadow">
                  <Compass className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-bold text-sm flex items-center gap-1.5">
                    <span>{c.title}</span>
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  </div>
                  <div className="text-[11px] text-cyan-200">{c.subtitle}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close concierge"
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Direct WhatsApp Banner */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5" />
                <span>WhatsApp Direct: {WHATSAPP_DISPLAY}</span>
              </span>
              <span className="underline">Chat →</span>
            </a>

            {/* Messages Area */}
            <div className="p-4 space-y-3 overflow-y-auto flex-1 bg-slate-50/80">
              <div className="p-3.5 rounded-2xl rounded-tl-sm bg-white border border-slate-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed shadow-xs">
                {c.welcomeMsg}
              </div>

              {/* Quick Topic Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickItems.map((item) => (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => handleQuickPrompt(item.q, item.a)}
                    className="text-start px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200/80 text-orange-700 text-xs font-semibold transition-colors"
                  >
                    {item.q}
                  </button>
                ))}
              </div>

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-orange-500 text-white font-medium"
                        : "bg-white border border-slate-200/80 text-slate-700 shadow-xs"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleCustomSubmit}
              className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={c.inputPlaceholder}
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="w-10 h-10 rounded-xl bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Buttons: Direct WhatsApp + Concierge */}
      <div className="flex items-center gap-2.5">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          title={`WhatsApp ${WHATSAPP_DISPLAY}`}
          className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-600/30 transition-all transform hover:-translate-y-0.5"
        >
          <PhoneCall className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 sm:px-5 py-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs sm:text-sm shadow-xl shadow-orange-500/30 transition-all transform hover:-translate-y-0.5"
        >
          {open ? <X className="w-4 h-4" /> : <MessageCircle className="w-4 h-4" />}
          <span>{c.buttonLabel}</span>
        </button>
      </div>
    </div>
  );
}
