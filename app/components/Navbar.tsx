"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/app/context/LanguageContext";
import { navItems } from "@/lib/data";
import { Menu, X } from "lucide-react";
import LanguageToggle from "./LanguageToggle";

export default function Navbar() {
  const { lang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navItems.map((item) => item.id);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled
            ? "border-b border-line bg-background/90 backdrop-blur-md py-3"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <button
            onClick={() => handleClick("home")}
            className="group flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface font-mono text-sm font-semibold text-phosphor transition-colors group-hover:border-phosphor/40">
              AF
            </div>
            <span className="hidden font-display text-base font-semibold text-white sm:block">
              {lang === "en" ? "Ahmed Fouda" : "أحمد فودة"}
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                  activeSection === item.id
                    ? "text-phosphor"
                    : "text-white/50 hover:text-white"
                }`}
              >
                {item.label[lang]}
                {activeSection === item.id && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px bg-phosphor" />
                )}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <button
              onClick={() => handleClick("contact")}
              className="hidden rounded-md bg-phosphor px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-primaryDim sm:block"
            >
              {lang === "en" ? "Contact" : "تواصل"}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-md border border-line bg-surface p-2 text-white lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-background/95 backdrop-blur"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-72 border-l border-line bg-surface p-6 pt-24">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleClick(item.id)}
                  className={`rounded-md px-4 py-3 text-left text-base transition-colors ${
                    activeSection === item.id
                      ? "bg-surface2 text-phosphor"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {item.label[lang]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
