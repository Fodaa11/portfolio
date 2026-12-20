"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import { uiuxProjects, uiuxCategories } from "@/lib/data";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Globe,
  Smartphone,
  Figma,
  ExternalLink,
  Filter,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

const iconMap: Record<string, LucideIcon> = {
  ShoppingBag,
  Globe,
  Smartphone,
};

type FilterType = "all" | "Salla" | "WordPress" | "Mobile";

export default function UIUXProjects() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<FilterType>("all");

  const filters: { id: FilterType; label: { en: string; ar: string } }[] = [
    { id: "all", label: { en: "All", ar: "الكل" } },
    { id: "Salla", label: { en: "Salla & Zid", ar: "سلة وزد" } },
    { id: "WordPress", label: { en: "WordPress", ar: "ووردبريس" } },
    { id: "Mobile", label: { en: "Mobile Apps", ar: "تطبيقات موبايل" } },
  ];

  const filtered = uiuxProjects.filter((p) => {
    if (filter === "all") return true;
    if (filter === "Salla") return p.platform.includes("Salla");
    if (filter === "WordPress") return p.platform === "WordPress";
    if (filter === "Mobile") return p.platform === "iOS / Android";
    return true;
  });

  return (
    <section id="uiux" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <span className="section-label">05 — {lang === "en" ? "UI/UX Design" : "تصميم واجهات"}</span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {lang === "en" ? "Design Portfolio" : "معرض التصميم"}
          </h2>
          <p className="mt-2 text-sm text-white/40">
            {lang === "en"
              ? "200+ e-commerce stores, WordPress sites, and mobile apps designed in Figma"
              : "أكثر من 200 متجر إلكتروني وموقع وتطبيق موبايل مصمم في Figma"}
          </p>
        </motion.div>

        {/* Categories */}
        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          {uiuxCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon] || ShoppingBag;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className="card card-hover rounded-lg p-4 flex items-center gap-3"
              >
                <Icon className="h-5 w-5 text-phosphor" />
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-white">{cat.title[lang]}</h3>
                  <p className="text-[11px] text-white/30">{cat.description[lang]}</p>
                </div>
                <span className="font-display text-xl font-bold text-phosphor">{cat.count}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-white/20" />
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                filter === f.id
                  ? "bg-phosphor text-black"
                  : "border border-line bg-surface text-white/50 hover:text-white"
              }`}
            >
              {f.label[lang]}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="card card-hover group flex flex-col rounded-lg overflow-hidden"
            >
              {/* Image / Placeholder */}
              <div className="relative h-40 border-b border-line bg-surface overflow-hidden">
                {p.image ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                  </>
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="text-4xl opacity-60">{p.emoji}</span>
                  </div>
                )}
                <span className="absolute right-2 top-2 rounded border border-line bg-background/80 px-2 py-0.5 text-[10px] text-phosphor backdrop-blur">
                  {p.platform}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-sm font-semibold text-white">{p.title}</h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-white/50">
                  {p.description[lang]}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {p.tags.map((t, j) => (
                    <span key={j} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Figma CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-8 text-center"
        >
          <a
            href="https://www.figma.com/design/Ofk3SWCKXmUErWknrIsh5F/Portfolio--Copy-"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-5 py-2.5 text-sm font-medium text-white/60 transition-all hover:border-phosphor/40 hover:text-phosphor"
          >
            <Figma className="h-4 w-4" />
            {lang === "en" ? "View All on Figma" : "شاهد الكل على Figma"}
            <ExternalLink className="h-3 w-3" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
