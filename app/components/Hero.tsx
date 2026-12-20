"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import { personal, summary, stats } from "@/lib/data";
import { motion } from "framer-motion";
import type { MotionStyle } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowDown,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Hero() {
  const { lang } = useLanguage();
  const fullName = personal.name[lang];

  // === Typewriter effect ===
  const [typedName, setTypedName] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [doneTyping, setDoneTyping] = useState(false);

  useEffect(() => {
    // Reset when name changes (language switch)
    setTypedName("");
    setDoneTyping(false);

    let i = 0;
    const interval = setInterval(() => {
      if (i < fullName.length) {
        setTypedName(fullName.substring(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setDoneTyping(true), 400);
      }
    }, 75);
    return () => clearInterval(interval);
  }, [fullName]);

  // Blinking cursor
  useEffect(() => {
    const c = setInterval(() => setShowCursor((p) => !p), 500);
    return () => clearInterval(c);
  }, []);

  // Floating labels — 24px from image
  const floatingLabels = [
    { text: "AI Engineer", pos: "top", delay: 0 },
    { text: "UI/UX Designer", pos: "bottom", delay: 1 },
    { text: "ML", pos: "left", delay: 0.5 },
    { text: "RAG", pos: "right", delay: 1.5 },
  ];

  const labelClass: Record<string, string> = {
    top: "absolute left-1/2 -translate-x-1/2",
    bottom: "absolute left-1/2 -translate-x-1/2",
    left: "absolute top-1/2 -translate-y-1/2",
    right: "absolute top-1/2 -translate-y-1/2",
  };

  const labelStyle: Record<string, MotionStyle> = {
    top: { top: "-24px" },
    bottom: { bottom: "-24px" },
    left: { left: "-24px" },
    right: { right: "-24px" },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-4 pt-24 pb-12"
    >
      <div className="mx-auto max-w-6xl w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
          {/* === LEFT === */}
          <div>
            {/* Status */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5">
              <span className="phosphor-dot animate-pulse-dot" />
              <span className="text-xs text-white/50">
                {lang === "en" ? "Available for work" : "متاح للعمل"}
              </span>
            </div>

            {/* Name — Typewriter */}
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl min-h-[1.3em]">
              <span>{typedName}</span>
              <span
                className="text-phosphor inline-block ml-1"
                style={{ opacity: showCursor ? 1 : 0 }}
              >
                |
              </span>
            </h1>

            {/* Elements below appear after typing finishes */}
            {doneTyping && (
              <>
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-3 text-lg text-phosphor sm:text-xl"
                >
                  <motion.span
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {personal.title[lang]}
                  </motion.span>
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="mt-6 max-w-xl text-sm leading-relaxed text-white/40"
                >
                  {summary[lang]}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 }}
                  className="mt-4 flex items-center gap-1.5 text-sm text-white/30"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {personal.location[lang]}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                  className="mt-8 flex flex-wrap gap-3"
                >
                  <button
                    onClick={() =>
                      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="rounded-md bg-phosphor px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-phosphorDim"
                  >
                    {lang === "en" ? "View Work" : "شاهد الأعمال"}
                  </button>
                  <button
                    onClick={() =>
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="rounded-md border border-line bg-surface px-6 py-3 text-sm font-semibold text-white/70 transition-colors hover:border-phosphor/40 hover:text-white"
                  >
                    {lang === "en" ? "Contact" : "تواصل"}
                  </button>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className="mt-6 flex gap-2"
                >
                  {[
                    { icon: Github, href: personal.github, label: "GitHub" },
                    { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
                    { icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
                    { icon: Phone, href: `tel:${personal.phone}`, label: "Phone" },
                  ].map((s, i) => (
                    <a
                      key={i}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-white/50 transition-all hover:border-phosphor/40 hover:text-phosphor"
                    >
                      <s.icon className="h-4 w-4" />
                    </a>
                  ))}
                </motion.div>
              </>
            )}
          </div>

          {/* === RIGHT — Profile image + floating labels === */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            {/* wrapper with padding for 24px labels */}
            <div className="relative" style={{ padding: "36px" }}>
              {/* Floating labels — 24px from image */}
              {floatingLabels.map((label, i) => (
                <motion.span
                  key={i}
                  className={`${labelClass[label.pos]} font-mono text-xs font-medium text-phosphor whitespace-nowrap z-10`}
                  style={{
                    ...labelStyle[label.pos],
                    textShadow: "0 0 10px rgba(0, 255, 148, 0.5)",
                  }}
                  animate={{
                    y: label.pos === "top" || label.pos === "bottom"
                      ? [0, -5, 0]
                      : 0,
                    x: label.pos === "left" || label.pos === "right"
                      ? [0, -5, 0]
                      : 0,
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: label.delay,
                  }}
                >
                  {label.text}
                </motion.span>
              ))}

              {/* Image — portrait frame, full face + hair */}
              <motion.div
                className="relative overflow-hidden rounded-xl border border-line bg-surface"
                style={{ height: "320px", width: "240px" }}
                animate={{
                  boxShadow: [
                    "0 0 0px rgba(0, 255, 148, 0)",
                    "0 0 20px rgba(0, 255, 148, 0.15)",
                    "0 0 0px rgba(0, 255, 148, 0)",
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile.webp"
                  alt={personal.name[lang]}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "center 15%" }}
                />
              </motion.div>

              {/* Corner accents */}
              <div className="absolute top-[32px] left-[32px] h-3 w-3 border-t border-l border-phosphor" />
              <div className="absolute top-[32px] right-[32px] h-3 w-3 border-t border-r border-phosphor" />
              <div className="absolute bottom-[32px] left-[32px] h-3 w-3 border-b border-l border-phosphor" />
              <div className="absolute bottom-[32px] right-[32px] h-3 w-3 border-b border-r border-phosphor" />
            </div>
          </motion.div>
        </div>

        {/* Stats — appear after typing */}
        {doneTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4"
          >
            {stats.map((stat, i) => (
              <div key={i} className="bg-surface p-5">
                <div className="font-display text-3xl font-bold text-phosphor">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-white/40">
                  {stat.label[lang]}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Scroll */}
      <button
        onClick={() =>
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/20 hover:text-phosphor"
        aria-label="Scroll"
      >
        <ArrowDown className="h-5 w-5" />
      </button>
    </section>
  );
}
