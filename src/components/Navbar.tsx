"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Our Work", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-dark/95 backdrop-blur-md shadow-2xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-24">
          <a href="#home" className="flex items-center gap-4">
            <Image
              src="/images/fav.webp"
              alt="Royale Electrical Group"
              width={60}
              height={60}
              className="h-16 w-auto"
              priority
            />
            <div className="hidden md:block font-[family-name:var(--font-space-grotesk)]">
              <span className="text-xl font-bold text-white tracking-tight">
                ROYALE
              </span>
              <p className="text-[11px] uppercase tracking-[0.25em] text-secondary font-medium -mt-0.5">
                Electrical Group
              </p>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] font-medium text-white/70 hover:text-white px-4 py-2 rounded-lg hover:bg-white/5 transition-all tracking-wide uppercase"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:0450407730"
              className="flex items-center gap-2 bg-secondary hover:bg-secondary-dark text-white ml-4 px-6 py-3 text-sm font-bold transition-all hover:scale-105 tracking-wide font-[family-name:var(--font-space-grotesk)]"
            >
              <Phone className="w-4 h-4" />
              0450 407 730
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-dark border-t border-white/10"
          >
            <div className="px-6 py-8 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-white/70 hover:text-white font-medium py-3 text-lg tracking-wide uppercase text-sm transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:0450407730"
                className="flex items-center justify-center gap-2 bg-secondary text-white px-6 py-4 font-bold w-full mt-4 text-lg"
              >
                <Phone className="w-5 h-5" />
                0450 407 730
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
