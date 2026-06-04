"use client";

import { motion } from "framer-motion";
import { Zap, Brain, Timer, CheckCircle2 } from "lucide-react";

const categories = [
  {
    icon: Zap,
    color: "text-amber-500",
    bgColor: "bg-amber-50 dark:bg-amber-900/20",
    borderColor: "border-amber-200 dark:border-amber-800",
    accentColor: "bg-amber-500",
    title: "Enerģijai un koncentrācijai",
    subtitle: "Dienas sākumam un aktīvām sesijām",
    foods: [
      { name: "Auzu biezputra", note: "lēnais cukurs, ilga sāta sajūta" },
      { name: "Rieksti un sēklas", note: "veselīgie tauki, E vitamīns" },
      { name: "Banāni", note: "ātrā enerģija, kālijs" },
      { name: "Olas un vistas gaļa", note: "proteīns, B vitamīni" },
      { name: "Lasis un tuncis", note: "Omega-3, D vitamīns" },
      { name: "Pilngraudu maize", note: "kompleksie ogļhidrāti" },
    ],
  },
  {
    icon: Brain,
    color: "text-violet-500",
    bgColor: "bg-violet-50 dark:bg-violet-900/20",
    borderColor: "border-violet-200 dark:border-violet-800",
    accentColor: "bg-violet-500",
    title: "Smadzeņu darbībai",
    subtitle: "Kognitīvai funkcijai un atmiņai",
    foods: [
      { name: "Lasis un sardīnes", note: "DHA Omega-3 smadzeņu šūnām" },
      { name: "Mellenes", note: "antioksidanti, uzlabo atmiņu" },
      { name: "Avokado", note: "veselīgi tauki, folskābe" },
      { name: "Zaļā tēja", note: "L-teanīns + kofeīns, fokuss" },
      { name: "Tumšā šokolāde 70%+", note: "flavonoīdi, asinsrite" },
      { name: "Ķirbju sēklas", note: "cinks, magnijs, dzelzs" },
    ],
  },
  {
    icon: Timer,
    color: "text-brand-600",
    bgColor: "bg-brand-50 dark:bg-brand-900/20",
    borderColor: "border-brand-200 dark:border-brand-800",
    accentColor: "bg-brand-500",
    title: "Ilgām programmēšanas sesijām",
    subtitle: "Izturībai un stabīlai enerģijai",
    foods: [
      { name: "Proteīna batoniņi", note: "bez cukura, ar olbaltumvielām" },
      { name: "Grieķu jogurts", note: "probiotiki, ilgs sātums" },
      { name: "Augļu smūtijs", note: "vitamīni, ātrs enerģijas papildinājums" },
      { name: "Ūdens 2–3 L dienā", note: "hidratācija = koncentrācija" },
      { name: "Tumšā šokolāde", note: "mazās devās — fokuss, garastāvoklis" },
      { name: "Humuss ar dārzeņiem", note: "kompleksie ogļhidrāti + šķiedras" },
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function NutriPlan() {
  return (
    <section
      id="nutri-plan"
      className="py-24 bg-surface-light-alt dark:bg-surface-dark-alt transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 text-sm font-medium mb-4">
            Uztura plāns
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Ko ēst, lai kodētu labāk?
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-base leading-relaxed">
            Pētījumi rāda: pareizs uzturs uzlabo koncentrāciju par 20–40% un
            samazina garīgo nogurumu. Šeit ir tas, kas darbojas CS studentiem.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`rounded-3xl border ${cat.borderColor} ${cat.bgColor} p-6 shadow-card hover:shadow-card-hover dark:shadow-card-dark dark:hover:shadow-card-dark-hover transition-all duration-300`}
              >
                {/* Icon header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2.5 rounded-xl bg-white dark:bg-slate-800 shadow-sm`}>
                    <Icon size={22} className={cat.color} />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-slate-900 dark:text-white text-base leading-tight">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {cat.subtitle}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div className={`h-0.5 ${cat.accentColor} rounded-full mb-5 opacity-30`} />

                {/* Food list */}
                <ul className="space-y-3">
                  {cat.foods.map((food) => (
                    <li key={food.name} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={16}
                        className={`${cat.color} flex-shrink-0 mt-0.5`}
                      />
                      <div>
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                          {food.name}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400 block">
                          {food.note}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom tip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 rounded-2xl bg-brand-600 dark:bg-brand-700 p-6 text-white text-center"
        >
          <p className="font-heading font-semibold text-lg mb-1">
            💡 Pro padoms
          </p>
          <p className="text-white/85 text-sm max-w-2xl mx-auto">
            Sagatavojiet ēdienu nedēļas sākumā (meal prep), lai programmēšanas
            sesiju laikā tēriņi laikam uz ēdiena gatavošanu būtu minimāli —
            vairāk laika kodam, vairāk enerģijas no pareiza ēdiena.
          </p>
        </motion.div>
      </div>
    </section>
  );
}