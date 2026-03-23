"use client";

import { motion } from "framer-motion";
import { Phone, ArrowDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-end overflow-hidden bg-dark">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/electricalwork.png"
          alt="Royale Electrical Group"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-dark/40" />
      </div>

      {/* Large logo watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03]">
        <Image
          src="/images/fav.webp"
          alt=""
          width={800}
          height={800}
          className="w-[600px] h-auto"
        />
      </div>

      <div className="relative z-10 w-full">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pb-20 pt-40">
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            {/* Left content */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-[2px] bg-secondary" />
                  <span className="text-secondary text-sm font-bold tracking-[0.2em] uppercase font-[family-name:var(--font-space-grotesk)]">
                    24/7 Emergency Service
                  </span>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-[0.95] mb-8 font-[family-name:var(--font-space-grotesk)]">
                  More than
                  <br />
                  just{" "}
                  <span className="text-secondary italic">
                    electricians.
                  </span>
                </h1>

                <p className="text-white/50 text-lg sm:text-xl max-w-xl mb-12 leading-relaxed">
                  Your trusted partners in keeping your home safe and efficient.
                  Fully qualified professionals delivering superior electrical
                  expertise across Australia.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="tel:0450407730"
                    className="group flex items-center gap-3 bg-secondary text-white px-8 py-5 text-lg font-bold transition-all hover:bg-secondary-dark font-[family-name:var(--font-space-grotesk)]"
                  >
                    <Phone className="w-5 h-5" />
                    Get a Free Quote
                  </a>
                  <a
                    href="#services"
                    className="flex items-center gap-3 border border-white/20 text-white px-8 py-5 text-lg font-medium transition-all hover:bg-white/5 font-[family-name:var(--font-space-grotesk)]"
                  >
                    View Services
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right - stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="grid grid-cols-2 gap-[1px] bg-white/10">
                {[
                  { number: "24/7", label: "Emergency Service" },
                  { number: "500+", label: "Happy Customers" },
                  { number: "100%", label: "Licensed & Insured" },
                  { number: "5★", label: "Google Rating" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-dark p-8 text-center"
                  >
                    <p className="text-3xl sm:text-4xl font-bold text-secondary font-[family-name:var(--font-space-grotesk)]">
                      {stat.number}
                    </p>
                    <p className="text-white/40 text-xs uppercase tracking-widest mt-2 font-medium">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex justify-center pb-8"
        >
          <a href="#services" className="text-white/30 hover:text-white/60 transition-colors">
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
