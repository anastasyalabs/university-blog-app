"use client";

import { motion } from "framer-motion";
import { ArrowDown, Code2, Salad } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-800 via-brand-700 to-slate-900" />

      {/* Decorative blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-400/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-600/10 rounded-full blur-3xl" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-sm font-medium mb-8"
        >
          <Salad size={16} className="text-brand-300" />
          Ēdiens + Kods = Labāka studiju nedēļa
          <Code2 size={16} className="text-brand-300" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-7xl leading-tight mb-6"
        >
          Labs kods sākas ar{" "}
          <span className="text-brand-300">labu enerģiju.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Uzzini, kā pareizs uzturs ietekmē produktivitāti, koncentrāciju un
          enerģiju datorzinātnieka studenta ikdienā. Dati, padomi un uztura
          plāns vienā vietā.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <a
            href="#nutri-plan"
            className="px-8 py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-400 text-white font-semibold text-base transition-all duration-200 shadow-lg hover:shadow-brand-500/40 hover:-translate-y-0.5"
          >
            Izpētīt uztura plānu
          </a>
          <a
            href="#productivity"
            className="px-8 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-base transition-all duration-200 backdrop-blur-sm hover:-translate-y-0.5"
          >
            Studenta nedēļa
          </a>
        </motion.div>

        {/* Author credit */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-white/50 text-sm"
        >
          Autore: <span className="text-white/80 font-medium">Anastasija Anciģina</span>
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={24} />
        </motion.div>
      </motion.div>

      {/* Floating cards decoration */}
      <motion.div
        initial={{ opacity: 0, x: 60, rotate: 6 }}
        animate={{ opacity: 1, x: 0, rotate: 6 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="absolute right-8 top-1/3 hidden xl:block bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-white text-sm"
      >
        <div className="font-semibold mb-1">☕ Rīta rutīna</div>
        <div className="text-white/70 text-xs">Auzu biezputra + zaļā tēja</div>
        <div className="text-brand-300 text-xs mt-1">+40% koncentrācija</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -60, rotate: -4 }}
        animate={{ opacity: 1, x: 0, rotate: -4 }}
        transition={{ duration: 0.7, delay: 1 }}
        className="absolute left-8 bottom-1/3 hidden xl:block bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-white text-sm"
      >
        <div className="font-semibold mb-1">🧠 Smadzeņu barība</div>
        <div className="text-white/70 text-xs">Lasis + avokado + mellenes</div>
        <div className="text-brand-300 text-xs mt-1">Omega-3 efekts</div>
      </motion.div>
    </section>
  );
}