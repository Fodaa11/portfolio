"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import { experiences } from "@/lib/data";
import { motion } from "framer-motion";
import { Calendar, Building2, ChevronRight } from "lucide-react";

export default function Experience() {
  const { lang, dir } = useLanguage();
  const isRtl = dir === "rtl";

  return (
    <section id="experience" className="relative px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <span className="section-label">03 — {lang === "en" ? "Experience" : "الخبرات"}</span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {lang === "en" ? "My Journey" : "رحلتي"}
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div
            className={`absolute top-0 h-full w-px bg-line ${isRtl ? "right-3" : "left-3"}`}
          />

          <div className="space-y-6">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`relative flex gap-5 ${isRtl ? "flex-row-reverse pr-10" : "pl-10"}`}
              >
                {/* Dot */}
                <div
                  className={`absolute top-6 ${isRtl ? "right-2.5" : "left-2.5"} phosphor-dot`}
                />

                {/* Card */}
                <div className="card card-hover flex-1 rounded-lg p-5">
                  <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {exp.role[lang]}
                      </h3>
                      <div className="mt-0.5 flex items-center gap-1.5 text-xs text-phosphor">
                        <Building2 className="h-3 w-3" />
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-white/30">
                      <Calendar className="h-3 w-3" />
                      {exp.period}
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1.5">
                    {exp.description.map((desc, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-xs leading-relaxed text-white/50"
                      >
                        <ChevronRight className="mt-0.5 h-3 w-3 shrink-0 text-phosphor ltr-flip" />
                        <span>{desc[lang]}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {exp.tags.map((t, j) => (
                      <span key={j} className="tag">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
