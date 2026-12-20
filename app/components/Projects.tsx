"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import { projects } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function Projects() {
  const { lang } = useLanguage();

  return (
    <section id="projects" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <span className="section-label">04 — {lang === "en" ? "AI Projects" : "مشاريع AI"}</span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {lang === "en" ? "AI & ML Work" : "أعمال الذكاء الاصطناعي"}
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="card card-hover group flex flex-col rounded-lg overflow-hidden"
            >
              {/* Header */}
              <div className="relative h-28 border-b border-line bg-surface flex items-center justify-center">
                <span className="text-4xl opacity-80">{p.emoji}</span>
                <span className="absolute right-3 top-3 rounded border border-line bg-background px-2 py-0.5 text-[10px] text-phosphor">
                  {p.badge[lang]}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-0.5 text-xs text-phosphor">{p.subtitle[lang]}</p>
                <p className="mt-3 flex-1 text-xs leading-relaxed text-white/50">
                  {p.description[lang]}
                </p>

                <ul className="mt-3 space-y-1">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-1.5 text-[11px] text-white/40">
                      <CheckCircle2 className="h-3 w-3 text-phosphor" />
                      {f[lang]}
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap gap-1">
                  {p.tech.map((t, j) => (
                    <span key={j} className="tag">{t}</span>
                  ))}
                </div>

                <a
                  href="https://github.com/Fodaa11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center gap-1 border-t border-line pt-3 text-xs text-white/40 transition-colors hover:text-phosphor"
                >
                  {lang === "en" ? "View on GitHub" : "عرض على GitHub"}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
