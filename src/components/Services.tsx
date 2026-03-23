"use client";

import { motion } from "framer-motion";
import {
  Cable,
  ShieldCheck,
  Wind,
  Building2,
  Wrench,
  Lightbulb,
  Settings,
  CircuitBoard,
  Phone,
} from "lucide-react";

const services = [
  {
    icon: CircuitBoard,
    title: "Board Upgrades",
    description: "Modernise your switchboard to meet current safety standards and handle increased electrical loads.",
    num: "01",
  },
  {
    icon: Cable,
    title: "Wiring & Rewiring",
    description: "Complete wiring solutions for new and existing properties with safe, reliable electrical systems.",
    num: "02",
  },
  {
    icon: ShieldCheck,
    title: "Safety Inspections",
    description: "Thorough electrical inspections to identify hazards and ensure compliance with Australian regulations.",
    num: "03",
  },
  {
    icon: Wind,
    title: "Air Conditioning",
    description: "Professional AC installation, repair and maintenance. Split systems, ducted and multi-head units.",
    num: "04",
  },
  {
    icon: Building2,
    title: "New Builds",
    description: "Full electrical fit-outs for new constructions, from planning through to final connection.",
    num: "05",
  },
  {
    icon: Wrench,
    title: "Repairs & Maintenance",
    description: "Quick, efficient repairs for all electrical issues. Regular maintenance to keep systems optimal.",
    num: "06",
  },
  {
    icon: Lightbulb,
    title: "Installations",
    description: "Professional installations — lighting, power points, EV chargers, appliances and all fixtures.",
    num: "07",
  },
  {
    icon: Settings,
    title: "Expert Consultations",
    description: "Tailored advice on electrical upgrades, energy efficiency and smart system design.",
    num: "08",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-16 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-secondary" />
              <span className="text-secondary text-sm font-bold tracking-[0.2em] uppercase font-[family-name:var(--font-space-grotesk)]">
                Services
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark leading-[1.05] font-[family-name:var(--font-space-grotesk)]">
              What we
              <br />
              <span className="text-primary">do best.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 flex items-end"
          >
            <p className="text-dark-light/60 text-lg max-w-xl leading-relaxed">
              From emergency repairs to complete new builds, Royale Electrical
              Group delivers top-notch craftsmanship across all electrical
              services. We adhere to the latest safety standards and use only
              quality materials.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-gray-200">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white p-8 group hover:bg-dark transition-all duration-500 cursor-default"
              >
                <div className="flex items-start justify-between mb-8">
                  <Icon className="w-7 h-7 text-primary group-hover:text-secondary transition-colors duration-500" />
                  <span className="text-[11px] font-bold text-gray-300 group-hover:text-white/20 font-[family-name:var(--font-space-grotesk)] transition-colors duration-500">
                    {service.num}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-dark group-hover:text-white mb-3 font-[family-name:var(--font-space-grotesk)] transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="text-dark-light/50 group-hover:text-white/50 text-sm leading-relaxed transition-colors duration-500">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 bg-primary"
        >
          <p className="text-white text-lg font-[family-name:var(--font-space-grotesk)] font-medium">
            Need something specific? Let&apos;s talk about your project.
          </p>
          <a
            href="tel:0450407730"
            className="flex items-center gap-2 bg-secondary text-white px-8 py-4 font-bold hover:bg-secondary-dark transition-all font-[family-name:var(--font-space-grotesk)] whitespace-nowrap"
          >
            <Phone className="w-4 h-4" />
            Call Us Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
