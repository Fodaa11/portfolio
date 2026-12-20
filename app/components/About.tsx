"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import { personal, summary, languages } from "@/lib/data";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, GraduationCap } from "lucide-react";

export default function About() {
  const { lang } = useLanguage();

  const infoItems = [
    {
      icon: MapPin,
      label: { en: "Location", ar: "الموقع" },
      value: personal.location[lang],
    },
    {
      icon: Mail,
      label: { en: "Email", ar: "البريد" },
      value: personal.email,
    },
    {
      icon: Phone,
      label: { en: "Phone", ar: "الهاتف" },
      value: personal.phone,
    },
    {
      icon: GraduationCap,
      label: { en: "Education", ar: "التعليم" },
      value: lang === "en" ? "B.Sc. AI Engineering" : "بكالوريوس هندسة AI",
    },
  ];

  return (
    <section id="about" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <span className="section-label">01 — {lang === "en" ? "About" : "نبذة"}</span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {lang === "en" ? "Who I Am" : "من أنا"}
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="card rounded-lg p-6"
          >
            <p className="text-sm leading-relaxed text-white/60">
              {summary[lang]}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { en: "AI Engineering", ar: "هندسة الذكاء الاصطناعي" },
                { en: "Machine Learning", ar: "تعلّم الآلة" },
                { en: "Computer Vision", ar: "رؤية حاسوبية" },
                { en: "Generative AI", ar: "ذكاء اصطناعي توليدي" },
                { en: "RAG", ar: "RAG" },
                { en: "UI/UX Design", ar: "تصميم واجهات" },
                { en: "E-Commerce", ar: "تجارة إلكترونية" },
              ].map((tag, i) => (
                <span key={i} className="tag">{tag[lang]}</span>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="space-y-4"
          >
            {/* Info */}
            <div className="card rounded-lg p-5">
              <div className="space-y-3">
                {infoItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <item.icon className="h-4 w-4 shrink-0 text-phosphor" />
                    <span className="text-white/40 text-xs">{item.label[lang]}</span>
                    <span className="ml-auto truncate text-white/70">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="card rounded-lg p-5">
              <h3 className="mb-3 text-xs uppercase tracking-wider text-white/30">
                {lang === "en" ? "Languages" : "اللغات"}
              </h3>
              <div className="space-y-3">
                {languages.map((l, i) => (
                  <div key={i}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-white/70">{l.name[lang]}</span>
                      <span className="text-white/30">{l.level[lang]}</span>
                    </div>
                    <div className="h-1 overflow-hidden rounded-full bg-line">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 * i }}
                        className="h-full bg-phosphor"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
