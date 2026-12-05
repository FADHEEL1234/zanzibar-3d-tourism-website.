import { motion } from "framer-motion";
import { Globe, Plane, Sun, Anchor } from "lucide-react";
import { useLang } from "../contexts/LanguageContext";

const aboutFeatures = [
  { titleKey: "location", descKey: "locationDesc", Icon: Globe },
  { titleKey: "climate", descKey: "climateDesc", Icon: Sun },
  { titleKey: "activities", descKey: "activitiesDesc", Icon: Anchor },
  { titleKey: "facts", descKey: "factsDesc", Icon: Plane },
] as const;

export default function About() {
  const { tr } = useLang();
  const about = tr.about;

  return (
    <section id="about" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative h-[480px] sm:h-[520px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="https://images.pexels.com/photos/21618973/pexels-photo-21618973.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt={about.spiceCaption}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                <h3 className="text-white font-bold text-2xl">{about.spiceCaption}</h3>
                <p className="text-amber-200 text-sm mt-1">{about.spiceLocation}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="inline-block px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-wider">
                {about.badge}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                {about.title}
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                {about.desc1}
              </p>
              <p className="text-slate-600 leading-relaxed text-base">
                {about.desc2}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {aboutFeatures.map((feat) => (
                <motion.div
                  key={feat.titleKey}
                  whileHover={{ y: -4 }}
                  className="p-5 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-orange-100 flex items-center justify-center mb-3.5 text-orange-600">
                    <feat.Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">{about[feat.titleKey]}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{about[feat.descKey]}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
