"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const coffeeVsWaterData = [
  { hour: "8:00", kafija: 72, udens: 68 },
  { hour: "9:00", kafija: 85, udens: 76 },
  { hour: "10:00", kafija: 90, udens: 82 },
  { hour: "11:00", kafija: 78, udens: 85 },
  { hour: "12:00", kafija: 60, udens: 83 },
  { hour: "13:00", kafija: 45, udens: 80 },
  { hour: "14:00", kafija: 55, udens: 78 },
  { hour: "15:00", kafija: 68, udens: 76 },
  { hour: "16:00", kafija: 50, udens: 74 },
];

const energyLevelData = [
  { sesija: "Sāks.", veseligs: 75, atriEd: 70 },
  { sesija: "30min", veseligs: 82, atriEd: 75 },
  { sesija: "1h", veseligs: 85, atriEd: 65 },
  { sesija: "1.5h", veseligs: 80, atriEd: 52 },
  { sesija: "2h", veseligs: 78, atriEd: 42 },
  { sesija: "2.5h", veseligs: 76, atriEd: 35 },
  { sesija: "3h", veseligs: 74, atriEd: 28 },
  { sesija: "3.5h", veseligs: 72, atriEd: 22 },
];

const radarData = [
  { subject: "Miegs", veseligs: 90, atriEd: 45 },
  { subject: "Fokuss", veseligs: 85, atriEd: 40 },
  { subject: "Enerģija", veseligs: 88, atriEd: 50 },
  { subject: "Garastāvoklis", veseligs: 82, atriEd: 38 },
  { subject: "Produktivitāte", veseligs: 87, atriEd: 42 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

interface ChartColors {
  grid: string;
  text: string;
  tooltipBg: string;
  tooltipBorder: string;
}

function useChartColors(): ChartColors {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) {
    return {
      grid: "#e2e8f0",
      text: "#64748b",
      tooltipBg: "#ffffff",
      tooltipBorder: "#e2e8f0",
    };
  }
  return theme === "dark"
    ? {
        grid: "#334155",
        text: "#94a3b8",
        tooltipBg: "#1e293b",
        tooltipBorder: "#334155",
      }
    : {
        grid: "#e2e8f0",
        text: "#64748b",
        tooltipBg: "#ffffff",
        tooltipBorder: "#e2e8f0",
      };
}

export default function Productivity() {
  const colors = useChartColors();

  return (
    <section
      id="productivity"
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
          <span className="inline-block px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400 text-sm font-medium mb-4">
            Dati un analīze
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-4">
            Produktivitāte un uzturs
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-base leading-relaxed">
            Vizuāli dati par to, kā dažādi ēšanas paradumi ietekmē studenta
            sniegumu ikdienas programmēšanas sesijās.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Coffee vs Water chart */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 shadow-card dark:shadow-card-dark"
          >
            <h3 className="font-heading font-bold text-slate-900 dark:text-white text-lg mb-1">
              Kafija pret ūdeni
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
              Enerģijas līmenis (%) dienas gaitā
            </p>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart
                data={coffeeVsWaterData}
                margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={colors.grid}
                  vertical={false}
                />
                <XAxis
                  dataKey="hour"
                  tick={{ fill: colors.text, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: colors.text, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  domain={[30, 100]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: colors.tooltipBg,
                    border: `1px solid ${colors.tooltipBorder}`,
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                  labelStyle={{ color: colors.text }}
                />
                <Legend
                  wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
                />
                <Bar
                  dataKey="kafija"
                  name="Kafija"
                  fill="#f59e0b"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="udens"
                  name="Ūdens"
                  fill="#22c55e"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Energy level line chart */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 shadow-card dark:shadow-card-dark"
          >
            <h3 className="font-heading font-bold text-slate-900 dark:text-white text-lg mb-1">
              Enerģijas līmenis sesijā
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
              Veselīgs ēdiens vs ātrais ēdiens
            </p>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart
                data={energyLevelData}
                margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={colors.grid}
                  vertical={false}
                />
                <XAxis
                  dataKey="sesija"
                  tick={{ fill: colors.text, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: colors.text, fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, 100]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: colors.tooltipBg,
                    border: `1px solid ${colors.tooltipBorder}`,
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Legend
                  wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
                />
                <Line
                  type="monotone"
                  dataKey="veseligs"
                  name="Veselīgs ēdiens"
                  stroke="#22c55e"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#22c55e" }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="atriEd"
                  name="Ātrais ēdiens"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#ef4444" }}
                  strokeDasharray="5 3"
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Radar chart — full width */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 shadow-card dark:shadow-card-dark"
        >
          <h3 className="font-heading font-bold text-slate-900 dark:text-white text-lg mb-1 text-center">
            Smadzeņu sniegums
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 text-center">
            Kopējais rādītāju salīdzinājums (0–100)
          </p>
          <div className="flex justify-center">
            <ResponsiveContainer width="100%" height={320}>
              <RadarChart data={radarData}>
                <PolarGrid stroke={colors.grid} />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: colors.text, fontSize: 12 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: colors.text, fontSize: 10 }}
                  axisLine={false}
                />
                <Radar
                  name="Veselīgs ēdiens"
                  dataKey="veseligs"
                  stroke="#22c55e"
                  fill="#22c55e"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar
                  name="Ātrais ēdiens"
                  dataKey="atriEd"
                  stroke="#ef4444"
                  fill="#ef4444"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Legend
                  wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: colors.tooltipBg,
                    border: `1px solid ${colors.tooltipBorder}`,
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Key stats */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {[
            { value: "+34%", label: "Fokuss ar veselīgu brokastīm" },
            { value: "2.5×", label: "Ilgākas produktīvas sesijas" },
            { value: "–45min", label: "Mazāk laika uzdevumu izpildei" },
            { value: "+28%", label: "Labāka atmiņas konsolidācija" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-900/20 p-4 text-center"
            >
              <div className="font-heading font-bold text-2xl text-brand-600 dark:text-brand-400 mb-1">
                {stat.value}
              </div>
              <div className="text-slate-600 dark:text-slate-400 text-xs leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}