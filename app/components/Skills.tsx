"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import { skillCategories } from "@/lib/data";
import { motion } from "framer-motion";
import {
  Brain,
  BarChart3,
  LineChart,
  Wrench,
  Palette,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  BarChart3,
  LineChart,
  Wrench,
  Palette,
};

export default function Skills() {
  const { lang } = useLanguage();

  return (
    <section id="skills" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <span className="section-label">02 — {lang === "en" ? "Skills" : "المهارات"}</span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {lang === "en" ? "Technical Arsenal" : "الترسانة التقنية"}
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || Brain;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="card card-hover rounded-lg p-5"
              >
                <div className="mb-4 flex items-center gap-3">
                  <Icon className="h-5 w-5 text-phosphor" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    {cat.title[lang]}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill, j) => (
                    <span key={j} className="tag">{skill}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
