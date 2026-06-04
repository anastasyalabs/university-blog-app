"use client";

import { motion } from "framer-motion";
import { Leaf, BarChart3, BookOpen, Heart } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Zinātniski pamatots",
    desc: "Uztura ieteikumi balstīti pētījumos par kognitīvo funkciju un produktivitāti.",
  },
  {
    icon: BarChart3,
    title: "Datu vizualizācija",
    desc: "Interaktīvas diagrammas rāda reālo ietekmi uz sniegumu studiju sesijās.",
  },
  {
    icon: BookOpen,
    title: "Praktiski padomi",
    desc: "Konkrēti, realizējami soļi CS studentam ar ierobežotu laiku un budžetu.",
  },
  {
    icon: Heart,
    title: "Holistiska pieeja",
    desc: "Uzturs, miegs, kustības un mentālā veselība kā viena sistēma.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-surface-light dark:bg-surface-dark transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 dark:from-brand-700 dark:to-slate-900 p-8 sm:p-12 text-white text-center shadow-xl relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            {/* Badge */}
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white/90 text-sm font-medium mb-6">
              Par šo vietni
            </span>

            {/* Tagline */}
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl mb-4 leading-tight">
              Ēdiens, kas palīdz kodēt labāk.
            </h2>

            <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              Code &amp; Calories ir resurss datorzinātnieka studentiem, kuri
              vēlas saprast saikni starp uzturu un produktivitāti. Mēs apkopojam
              pētījumus, datus un praktiskus padomus vienā viegli lasāmā vietā —
              lai tavs kods būtu tik labs, cik laba ir tava enerģija.
            </p>

            {/* Features grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.1 }}
                    className="flex items-start gap-3 bg-white/10 rounded-2xl p-4 border border-white/15"
                  >
                    <div className="p-2 rounded-xl bg-white/15 flex-shrink-0">
                      <Icon size={18} className="text-brand-200" />
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm mb-0.5">
                        {f.title}
                      </p>
                      <p className="text-white/70 text-xs leading-relaxed">
                        {f.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-10 pt-8 border-t border-white/20">
              <p className="text-white/60 text-sm">
                Sākies ar nelielu soli — pamēģini rīt ēst veselīgas brokastis
                pirms pirmās programmēšanas sesijas. Atšķirību sajutīsi pēc
                dažām dienām.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}