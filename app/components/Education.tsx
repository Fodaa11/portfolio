"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import { education, courses } from "@/lib/data";
import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, Star, BookOpen } from "lucide-react";

export default function Education() {
  const { lang } = useLanguage();

  return (
    <section id="education" className="relative px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <span className="section-label">06 — {lang === "en" ? "Education" : "التعليم"}</span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {lang === "en" ? "Learning Path" : "مسار التعلم"}
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          {/* Education */}
          <div className="space-y-4">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="card card-hover rounded-lg p-6"
              >
                <div className="mb-3 flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface">
                    <GraduationCap className="h-5 w-5 text-phosphor" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-base font-semibold text-white">
                      {edu.degree[lang]}
                    </h3>
                    <p className="mt-0.5 text-xs text-white/50">{edu.institution}</p>
                  </div>
                </div>

                <div className="mb-3 flex items-center gap-1.5 text-xs text-white/30">
                  <Calendar className="h-3 w-3" />
                  {edu.period}
                </div>

                <p className="text-xs leading-relaxed text-white/50">
                  {edu.detail[lang]}
                </p>

                <div className="mt-4 flex items-center gap-3 rounded-md border border-line bg-surface px-3 py-2">
                  <Star className="h-4 w-4 text-phosphor" />
                  <span className="text-xs text-white/40">
                    {lang === "en" ? "GPA" : "المعدل"}: {" "}
                    <span className="font-semibold text-phosphor">{edu.gpa}</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Courses */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="card rounded-lg p-5">
              <div className="mb-3 flex items-center gap-2">
                <Award className="h-4 w-4 text-phosphor" />
                <h3 className="text-sm font-semibold text-white">
                  {lang === "en" ? "Certifications" : "الشهادات"}
                </h3>
              </div>
              <div className="space-y-2">
                {courses.map((c, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between gap-2 rounded-md border border-line bg-surface p-2.5"
                  >
                    <div className="flex-1">
                      <div className="text-xs font-medium text-white/70">{c.name[lang]}</div>
                      <div className="mt-0.5 flex items-center gap-1 text-[11px] text-white/30">
                        <BookOpen className="h-2.5 w-2.5" />
                        {c.provider}
                      </div>
                    </div>
                    <span className="shrink-0 rounded border border-line bg-background px-1.5 py-0.5 text-[10px] text-phosphor">
                      {c.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card rounded-lg p-5">
              <h3 className="mb-3 text-sm font-semibold text-white">
                {lang === "en" ? "Achievements" : "الإنجازات"}
              </h3>
              <ul className="space-y-1.5 text-xs text-white/50">
                {[
                  { en: "3 graduation projects in AI", ar: "3 مشاريع تخرج في AI" },
                  { en: "200+ e-commerce stores launched", ar: "أكثر من 200 متجر إلكتروني" },
                  { en: "Up to 40% conversion improvement", ar: "تحسين التحويل حتى 40%" },
                  { en: "Training at NTI & ITI", ar: "تدريب في NTI و ITI" },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="phosphor-dot" style={{ width: 4, height: 4 }} />
                    {item[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
