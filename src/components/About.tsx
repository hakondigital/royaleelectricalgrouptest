"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-28 bg-dark">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/work-photo-4.webp"
                alt="Royale Electrical Group at work"
                fill
                className="object-cover"
              />
            </div>
            {/* Accent bar */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-secondary -z-10" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[2px] bg-secondary" />
              <span className="text-secondary text-sm font-bold tracking-[0.2em] uppercase font-[family-name:var(--font-space-grotesk)]">
                About Us
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-white leading-[1.1] mb-8 font-[family-name:var(--font-space-grotesk)]">
              Your go-to for superior
              <br />
              <span className="text-secondary">electrical expertise.</span>
            </h2>

            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-xl">
              At Royale Electrical Group, we&apos;re more than just
              electricians. We&apos;re your trusted partners in keeping your
              home safe and efficient. Our team of fully qualified professionals
              bring years of experience to every job.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-12">
              {[
                { title: "Expert Team", desc: "Highly skilled professionals with years of industry experience" },
                { title: "Quality Work", desc: "Top-notch craftsmanship using the best materials and techniques" },
                { title: "Safety First", desc: "We adhere to the latest safety standards on every single job" },
                { title: "Customer Focus", desc: "Respectful, punctual and friendly service — satisfaction guaranteed" },
              ].map((item) => (
                <div key={item.title} className="border-l-2 border-secondary/30 pl-5">
                  <h3 className="text-white font-bold mb-1 font-[family-name:var(--font-space-grotesk)]">
                    {item.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-6">
              {[
                "Licensed & Insured",
                "Transparent Pricing",
                "Clean Worksite Guarantee",
                "Warranty on All Work",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-secondary" />
                  <span className="text-white/60 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
