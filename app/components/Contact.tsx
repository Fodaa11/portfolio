"use client";

import { useLanguage } from "@/app/context/LanguageContext";
import { personal } from "@/lib/data";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
} from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Portfolio Contact from ${form.name}`;
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const contacts = [
    { icon: Mail, label: { en: "Email", ar: "البريد" }, value: personal.email, href: `mailto:${personal.email}` },
    { icon: Phone, label: { en: "Phone", ar: "الهاتف" }, value: personal.phone, href: `tel:${personal.phone}` },
    { icon: Linkedin, label: { en: "LinkedIn", ar: "لينكدإن" }, value: "ahmedfouda11", href: personal.linkedin },
    { icon: Github, label: { en: "GitHub", ar: "جيت هاب" }, value: "Fodaa11", href: personal.github },
  ];

  return (
    <section id="contact" className="relative px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <span className="section-label">07 — {lang === "en" ? "Contact" : "تواصل"}</span>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {lang === "en" ? "Let's Connect" : "لنتواصل"}
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Contact cards */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="space-y-2"
          >
            {contacts.map((c, i) => (
              <a
                key={i}
                href={c.href}
                target={c.icon === Linkedin || c.icon === Github ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="card card-hover flex items-center gap-3 rounded-lg p-4"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface">
                  <c.icon className="h-4 w-4 text-phosphor" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] text-white/30">{c.label[lang]}</div>
                  <div className="truncate text-sm text-white/70">{c.value}</div>
                </div>
                <Send className="h-3 w-3 text-white/20" />
              </a>
            ))}
            <div className="card flex items-center gap-3 rounded-lg p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface">
                <MapPin className="h-4 w-4 text-phosphor" />
              </div>
              <div className="flex-1">
                <div className="text-[11px] text-white/30">{lang === "en" ? "Location" : "الموقع"}</div>
                <div className="text-sm text-white/70">{personal.location[lang]}</div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="card rounded-lg p-6"
          >
            <h3 className="mb-4 text-sm font-semibold text-white">
              {lang === "en" ? "Send a Message" : "ابعت رسالة"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="mb-1 block text-[11px] text-white/40">
                  {lang === "en" ? "Name" : "الاسم"}
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-white placeholder-white/20 outline-none transition-colors focus:border-phosphor/40"
                  placeholder={lang === "en" ? "John Doe" : "محمد أحمد"}
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-white/40">
                  {lang === "en" ? "Email" : "البريد"}
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-white placeholder-white/20 outline-none transition-colors focus:border-phosphor/40"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-white/40">
                  {lang === "en" ? "Message" : "الرسالة"}
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-md border border-line bg-surface px-3 py-2 text-sm text-white placeholder-white/20 outline-none transition-colors focus:border-phosphor/40"
                  placeholder={lang === "en" ? "Tell me about your project..." : "احكيلي عن مشروعك..."}
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-md bg-phosphor px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-primaryDim"
              >
                {sent
                  ? (lang === "en" ? "Opening..." : "جاري الفتح...")
                  : (lang === "en" ? "Send" : "إرسال")}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-16 border-t border-line pt-6 flex flex-wrap items-center justify-center gap-2"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface font-mono text-xs font-semibold text-phosphor">
            AF
          </div>
          <span className="text-xs text-white/30">
            {personal.name[lang]} · {new Date().getFullYear()}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
