"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AlertTriangle, TrendingDown } from "lucide-react";

interface BadHabit {
  emoji: string;
  front: string;
  category: string;
  consequence: string;
  detail: string;
  severity: "high" | "medium" | "low";
}

const habits: BadHabit[] = [
  {
    emoji: "⚡",
    front: "Enerģijas dzērieni",
    category: "Stimulanti",
    consequence: "Nogurums un sabrukums",
    detail:
      "Pēc īslaicīga pieauguma seko straujš enerģijas kritums. Izraisa trauksmi, traucē miegu un deformē dabisko enerģijas ritmu.",
    severity: "high",
  },
  {
    emoji: "🍔",
    front: "Ātrais ēdiens",
    category: "Uzturvielas",
    consequence: "Vāja koncentrācija",
    detail:
      "Piesātinātie tauki un cukuri samazina asins plūsmu smadzenēs. Pēc hamburgera produktivitāte var krist par 30% uz 2–4 stundām.",
    severity: "high",
  },
  {
    emoji: "🍬",
    front: "Pārmērīgs cukurs",
    category: "Glikēmija",
    consequence: "Nestabils cukura līmenis",
    detail:
      "Straujš cukura līmeņa pieaugums un kritums rada 'smadzeņu miglu', aizkaitināmību un grūtības fokusēties uz sarežģītiem uzdevumiem.",
    severity: "medium",
  },
  {
    emoji: "🥔",
    front: "Čipsi un krekeri",
    category: "Uzkodas",
    consequence: "Stress un vāja atmiņa",
    detail:
      "Transtauki un sāls pārslodze ietekmē kortizola līmeni. Regulāra lietošana pasliktina darba atmiņu un spēju mācīties jaunu materiālu.",
    severity: "medium",
  },
  {
    emoji: "🥤",
    front: "Saldinātas gāzētas dziras",
    category: "Dzērieni",
    consequence: "Slikts miegs un dehidratācija",
    detail:
      "Cukurs + kofeīns pirms vakara programmēšanas sesijas sabojā miega kvalitāti. Dehidratācija par 2% samazina kognitīvo spēju par 20%.",
    severity: "low",
  },
  {
    emoji: "🍕",
    front: "Vēlās vakariņas + kodēšana",
    category: "Režīms",
    consequence: "Zema produktivitāte nākamajā dienā",
    detail:
      "Smags ēdiens 2–3 stundas pirms gulēšanas traucē REM miegu. Miega trūkums reducē problēmu risināšanas spējas tikpat, kā alkohola reibums.",
    severity: "medium",
  },
];

const severityConfig = {
  high: {
    badge: "Augsts risks",
    badgeClass:
      "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300",
    frontBorder: "border-red-200 dark:border-red-800",
    frontBg: "bg-red-50/50 dark:bg-red-900/10",
  },
  medium: {
    badge: "Vidējs risks",
    badgeClass:
      "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300",
    frontBorder: "border-amber-200 dark:border-amber-800",
    frontBg: "bg-amber-50/50 dark:bg-amber-900/10",
  },
  low: {
    badge: "Zems risks",
    badgeClass:
      "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    frontBorder: "border-slate-200 dark:border-slate-700",
    frontBg: "bg-slate-50/50 dark:bg-slate-800/30",
  },
};

function FlipCard({ habit }: { habit: BadHabit }) {
  const [flipped, setFlipped] = useState(false);
  const config = severityConfig[habit.severity];

  return (
    <div
      className="perspective-1000 h-52 cursor-pointer"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped(!flipped)}
      role="button"
      tabIndex={0}
      aria-label={`${habit.front} — klikšķini, lai uzzinātu sekas`}
      onKeyDown={(e) => e.key === "Enter" && setFlipped(!flipped)}
    >
      <div
        className={`relative w-full h-full transform-style-3d transition-transform duration-500 ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <div
          className={`absolute inset-0 backface-hidden rounded-2xl border ${config.frontBorder} ${config.frontBg} p-5 flex flex-col justify-between shadow-card dark:shadow-card-dark`}
        >
          <div className="flex items-start justify-between">
            <span className="text-3xl">{habit.emoji}</span>
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full ${config.badgeClass}`}
            >
              {config.badge}
            </span>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              {habit.category}
            </p>
            <h3 className="font-heading font-bold text-slate-900 dark:text-white text-lg leading-tight">
              {habit.front}
            </h3>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Uzvelc, lai redzētu sekas →
          </p>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-slate-800 dark:bg-slate-900 border border-slate-700 p-5 flex flex-col justify-between shadow-card-dark">
          <div className="flex items-center gap-2">
            <TrendingDown size={16} className="text-red-400" />
            <span className="text-red-400 font-semibold text-sm">
              {habit.consequence}
            </span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">{habit.detail}</p>
          <div className="flex items-center gap-1 text-slate-500 text-xs">
            <AlertTriangle size={12} />
            <span>Bieža lietošana ir kaitīga</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function BadHabits() {
  return (
    <section
      id="bad-habits"
      className="py-24 bg-surface-light dark:bg-surface-dark transition-colors duration-300"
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
          <span className="inline-block px-3 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm font-medium mb-4">
            Kas nav ieteicams
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Sliktie uztura ieradumi
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-base leading-relaxed">
            Uzvelc uz kartiņas, lai uzzinātu, kā šie ēdieni un dzērieni ietekmē
            tavu sniegumu programmēšanas sesijās.
          </p>
        </motion.div>

        {/* Flip cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {habits.map((habit, i) => (
            <motion.div
              key={habit.front}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <FlipCard habit={habit} />
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            { label: "Produktivitāte", drop: "–30%", desc: "ātrā ēdiena dēļ" },
            { label: "Kognitīvā spēja", drop: "–20%", desc: "dehidratācijas gadījumā" },
            { label: "Miega kvalitāte", drop: "–40%", desc: "vēlu ēšanas dēļ" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4 text-center"
            >
              <div className="font-heading font-bold text-2xl text-red-500 mb-1">
                {stat.drop}
              </div>
              <div className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                {stat.label}
              </div>
              <div className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                {stat.desc}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}