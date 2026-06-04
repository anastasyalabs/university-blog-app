"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { ShieldCheck, Clock, AlertCircle } from "lucide-react";

interface Supplement {
  name: string;
  emoji: string;
  image: string;
  category: string;
  tagline: string;
  dose: string;
  timing: string;
  benefits: string[];
  studentTip: string;
  warning: string | null;
  color: {
    bg: string;
    border: string;
    badge: string;
    badgeText: string;
    dot: string;
    glow: string;
  };
}

const supplements: Supplement[] = [
  {
    name: "Kreatīns",
    emoji: "⚡",
    image: "/images/vitamins/creatine.jpg",
    category: "Spēks & Enerģija",
    tagline: "Ātrāka domāšana, vairāk enerģijas šūnās",
    dose: "3–5 g dienā",
    timing: "Jebkurā laikā — konsekvence svarīgāka par laiku",
    benefits: [
      "Uzlabo īstermiņa atmiņu un apstrādes ātrumu",
      "Papildina ATP rezerves smadzeņu šūnās",
      "Samazina garīgo nogurumu ilgās sesijās",
      "Lētākais un vispētītākais sporta uztura papildinājums",
    ],
    studentTip:
      "Viena tējkarote kreatīna monohydrāta (5 g) rīta smūtijā — to nejūt pēc garšas, bet efektu sajūti pēc 2–4 nedēļām.",
    warning: null,
    color: {
      bg: "bg-amber-50 dark:bg-amber-900/15",
      border: "border-amber-200 dark:border-amber-800",
      badge: "bg-amber-100 dark:bg-amber-900/40",
      badgeText: "text-amber-700 dark:text-amber-300",
      dot: "bg-amber-400",
      glow: "shadow-amber-100 dark:shadow-amber-900/20",
    },
  },
  {
    name: "Proteīns",
    emoji: "💪",
    image: "/images/vitamins/protein.jpg",
    category: "Atjaunošanās & Sāta sajūta",
    tagline: "Ātras maltītes aizstājējs, muskuļu atjaunošana",
    dose: "20–40 g pēc nepieciešamības",
    timing: "Pēc treniņa vai kā uzkoda starp nodarbībām",
    benefits: [
      "Nodrošina aminoskābes smadzeņu neirotransmiteriem",
      "Ilga sāta sajūta — mazāk uzkodas sesiju laikā",
      "Sūkalu proteīns satur triptofānu (priekšteči serotonīnam)",
      "Ātrākā alternatīva pilnvērtīgai maltītei",
    ],
    studentTip:
      "Proteīna kokteiļus gatavo vienā minūtē — ideāli pirms lekcijas vai pēc laboratorijas darba, kad nav laika gatavot.",
    warning: "Izvēlies produktus bez liekā cukura — lasi sastāvu.",
    color: {
      bg: "bg-brand-50 dark:bg-brand-900/15",
      border: "border-brand-200 dark:border-brand-800",
      badge: "bg-brand-100 dark:bg-brand-900/40",
      badgeText: "text-brand-700 dark:text-brand-300",
      dot: "bg-brand-400",
      glow: "shadow-brand-100 dark:shadow-brand-900/20",
    },
  },
  {
    name: "Magnijs B6",
    emoji: "🌙",
    image: "/images/vitamins/magnesium.jpg",
    category: "Miegs & Stress",
    tagline: "Dziļāks miegs, mazāk trauksmes sesijās",
    dose: "300–400 mg magnija + B6 vakarā",
    timing: "30–60 min pirms gulēšanas",
    benefits: [
      "Regulē kortizola (stresa hormona) līmeni",
      "Padziļina REM miegu — labāka atmiņas konsolidācija",
      "B6 uzlabo magnija uzsūkšanos un serotonīna sintēzi",
      "Mazina muskuļu sasprindzinājumu no ilgas sēdēšanas",
    ],
    studentTip:
      "Eksāmenu periodā magnijs ir #1 papildinājums. Stresa apstākļos organisms magniju patērē daudz ātrāk — deficīts rodas ātri.",
    warning: "Pārdozēšana var izraisīt caureju — sāc ar mazāku devu.",
    color: {
      bg: "bg-violet-50 dark:bg-violet-900/15",
      border: "border-violet-200 dark:border-violet-800",
      badge: "bg-violet-100 dark:bg-violet-900/40",
      badgeText: "text-violet-700 dark:text-violet-300",
      dot: "bg-violet-400",
      glow: "shadow-violet-100 dark:shadow-violet-900/20",
    },
  },
  {
    name: "Vitamīns D3",
    emoji: "☀️",
    image: "/images/vitamins/D3.jpg",
    category: "Imunitāte & Garastāvoklis",
    tagline: "Latvijas ziemā — gandrīz obligāts",
    dose: "1000–4000 IU dienā",
    timing: "No rīta kopā ar taukainiem pārtikas produktiem",
    benefits: [
      "Uzlabo garastāvokli — samazina sezonālo depresiju",
      "Regulē imūnsistēmu, mazāk saslimšanas gadījumu",
      "Ietekmē testosterona un serotonīna sintēzi",
      "Latvijā >80% iedzīvotāju rudenī/ziemā ir deficīts",
    ],
    studentTip:
      "Pērc D3 + K2 kombinācijā — K2 novirza kalciju uz kauliem, nevis artērijām. Obligāts no oktobra līdz aprīlim.",
    warning: null,
    color: {
      bg: "bg-yellow-50 dark:bg-yellow-900/15",
      border: "border-yellow-200 dark:border-yellow-800",
      badge: "bg-yellow-100 dark:bg-yellow-900/40",
      badgeText: "text-yellow-700 dark:text-yellow-300",
      dot: "bg-yellow-400",
      glow: "shadow-yellow-100 dark:shadow-yellow-900/20",
    },
  },
  {
    name: "Vitamīns C",
    emoji: "🍊",
    image: "/images/vitamins/C.jpg",
    category: "Antioksidants & Imunitāte",
    tagline: "Aizsarg pret oksidatīvo stresu no koda",
    dose: "500–1000 mg dienā",
    timing: "Ar ēdienu — mazāk kairina kuņģi",
    benefits: [
      "Spēcīgs antioksidants — aizsargā smadzeņu šūnas",
      "Atbalsta kortizola regulāciju stresainā periodā",
      "Uzlabo dzelzs uzsūkšanos no augu produktiem",
      "Paātrina atjaunošanos pēc slimošanas",
    ],
    studentTip:
      "Sesijas laikā dubultо devu līdz 1000 mg — akūts stress palielina organisma C vitamīna patēriņu par 30–50%.",
    warning: "Devas >2000 mg var izraisīt gremošanas traucējumus.",
    color: {
      bg: "bg-orange-50 dark:bg-orange-900/15",
      border: "border-orange-200 dark:border-orange-800",
      badge: "bg-orange-100 dark:bg-orange-900/40",
      badgeText: "text-orange-700 dark:text-orange-300",
      dot: "bg-orange-400",
      glow: "shadow-orange-100 dark:shadow-orange-900/20",
    },
  },
  {
    name: "Omega-3",
    emoji: "🐟",
    image: "",
    category: "Smadzenes & Iekaisums",
    tagline: "DHA — burtiski smadzeņu celtniecības bloks",
    dose: "1–3 g EPA+DHA dienā",
    timing: "Kopā ar ēdienu, kurš satur taukus",
    benefits: [
      "DHA veido ~30% smadzeņu šūnu membrānu struktūru",
      "Uzlabo neiroplasticitāti — spēju mācīties jaunas lietas",
      "Mazina neiropiekaisumu no stresa un slikta miega",
      "Samazina depresijas un trauksmes risku",
    ],
    studentTip:
      "Ja ēd lasi 2× nedēļā, papildinājums var nebūt vajadzīgs. Pārējiem — zivju eļļas kapsulas ir viens no visvairāk pētītajiem papildinājumiem.",
    warning: "Lielas devas var šķaidīt asinis — konsultējies pirms operācijām.",
    color: {
      bg: "bg-sky-50 dark:bg-sky-900/15",
      border: "border-sky-200 dark:border-sky-800",
      badge: "bg-sky-100 dark:bg-sky-900/40",
      badgeText: "text-sky-700 dark:text-sky-300",
      dot: "bg-sky-400",
      glow: "shadow-sky-100 dark:shadow-sky-900/20",
    },
  },
];

function SupplementPhoto({ supplement }: { supplement: Supplement }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-56 flex-shrink-0 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 overflow-hidden">
      {!imgError && supplement.image ? (
        <Image
          src={supplement.image}
          alt={supplement.name}
          fill
          className="object-cover"
          onError={() => setImgError(true)}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl select-none">{supplement.emoji}</span>
        </div>
      )}
      {/* Category badge pinned over photo */}
      <div className="absolute inset-0 pointer-events-none">
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm ${supplement.color.badge} ${supplement.color.badgeText}`}
        >
          {supplement.category}
        </span>
      </div>
    </div>
  );
}

function SupplementCard({ supplement }: { supplement: Supplement }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="perspective-1000 h-[460px] cursor-pointer"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped((f) => !f)}
      role="button"
      tabIndex={0}
      aria-label={`${supplement.name} — klikšķini, lai uzzinātu vairāk`}
      onKeyDown={(e) => e.key === "Enter" && setFlipped((f) => !f)}
    >
      <div
        className={`relative w-full h-full transform-style-3d transition-transform duration-500 ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* ── FRONT ── */}
        <div
          className={`absolute inset-0 backface-hidden rounded-3xl border ${supplement.color.border} ${supplement.color.bg} flex flex-col shadow-card dark:shadow-card-dark overflow-hidden`}
        >
          <SupplementPhoto supplement={supplement} />

          <div className="flex flex-col justify-between flex-1 p-5">
            <div>
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-1">
                {supplement.name}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                {supplement.tagline}
              </p>
            </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck size={13} className={supplement.color.badgeText} />
              <span className="font-medium">Deva:</span> {supplement.dose}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Clock size={13} className={supplement.color.badgeText} />
              <span className="font-medium">Laiks:</span> {supplement.timing}
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 pt-1">
              Uzvelc, lai uzzinātu vairāk →
            </p>
          </div>
          </div>
        </div>

        {/* ── BACK ── */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-slate-800 dark:bg-slate-900 border border-slate-700 flex flex-col overflow-hidden shadow-card-dark">
          {/* Back header */}
          <div
            className={`px-5 py-4 border-b border-slate-700 flex items-center justify-between flex-shrink-0`}
          >
            <div>
              <p className={`text-xs font-semibold ${supplement.color.badgeText} mb-0.5`}>
                {supplement.category}
              </p>
              <p className="text-white font-heading font-bold text-lg">
                {supplement.name}
              </p>
            </div>
            <span className="text-3xl">{supplement.emoji}</span>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {/* Benefits */}
            <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-2">
              Ieguvumi
            </p>
            <ul className="space-y-2 mb-4">
              {supplement.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-slate-300 text-xs">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${supplement.color.dot} flex-shrink-0 mt-1.5`}
                  />
                  {b}
                </li>
              ))}
            </ul>

            {/* Warning if any */}
            {supplement.warning && (
              <div className="flex items-start gap-2 bg-red-900/30 border border-red-800/50 rounded-xl p-3 mb-4">
                <AlertCircle size={13} className="text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-300 text-xs">{supplement.warning}</p>
              </div>
            )}
          </div>

          {/* Student tip footer */}
          <div className="px-5 py-3 bg-slate-900/60 border-t border-slate-700 flex-shrink-0">
            <p className="text-xs text-slate-400">
              <span className="text-brand-400 font-semibold">🎓 </span>
              {supplement.studentTip}
            </p>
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

export default function Supplements() {
  return (
    <section
      id="supplements"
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
          <span className="inline-block px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 text-sm font-medium mb-4">
            Uztura papildinājumi
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Uztura papildinājumi studentam
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-base leading-relaxed">
            Pārbaudīti papildinājumi, kas palīdz uzturēt smadzeņu darbību,
            miegu un enerģiju intensīvā studiju periodā. Uzvelc uz kartiņas,
            lai redzētu devas un padomus.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {supplements.map((supplement, i) => (
            <motion.div
              key={supplement.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.09 }}
            >
              <SupplementCard supplement={supplement} />
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-5 flex items-start gap-3"
        >
          <AlertCircle
            size={18}
            className="text-slate-400 dark:text-slate-500 flex-shrink-0 mt-0.5"
          />
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Svarīgi:
            </span>{" "}
            Šī informācija ir izglītojoša un nav medicīnisks ieteikums. Pirms
            jebkādu papildinājumu lietošanas konsultējies ar ārstu vai
            farmaceitu, īpaši ja lieto medikamentus vai ir veselības problēmas.
            Labākais avots uzturvielām vienmēr ir pilnvērtīgs ēdiens.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
