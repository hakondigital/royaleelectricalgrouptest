"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Clock, MapPin, Send } from "lucide-react";

export default function Contact() {
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = `${firstNameRef.current?.value || ""} ${lastNameRef.current?.value || ""}`.trim();
    const email = emailRef.current?.value || "";
    const phone = phoneRef.current?.value || "";
    const service = serviceRef.current?.value || "";
    const message = messageRef.current?.value || "";

    const subject = encodeURIComponent(`Quote Request — ${service || "General Enquiry"}`);
    const body = encodeURIComponent(
      `Hi Royale Electrical Group,\n\nI'd like to request a quote.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\n${message}\n\nThanks!`
    );

    window.location.href = `mailto:royalelecgroup@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[2px] bg-secondary" />
              <span className="text-secondary text-sm font-bold tracking-[0.2em] uppercase font-[family-name:var(--font-space-grotesk)]">
                Contact
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-dark leading-[1.1] mb-6 font-[family-name:var(--font-space-grotesk)]">
              Ready to get
              <br />
              <span className="text-primary">started?</span>
            </h2>

            <p className="text-dark-light/50 text-lg leading-relaxed mb-12 max-w-md">
              Whether it&apos;s an emergency or a planned project, we&apos;re
              here to help. Contact us for a free, no-obligation quote.
            </p>

            <div className="space-y-8">
              {[
                { icon: Phone, label: "Call Us", value: "0450 407 730", href: "tel:0450407730" },
                { icon: Mail, label: "Email Us", value: "royalelecgroup@gmail.com", href: "mailto:royalelecgroup@gmail.com" },
                { icon: Clock, label: "Hours", value: "24/7 Emergency Service", href: null },
                { icon: MapPin, label: "Service Area", value: "Australia Wide", href: null },
              ].map((item) => {
                const Icon = item.icon;
                const Wrapper = item.href ? "a" : "div";
                return (
                  <Wrapper
                    key={item.label}
                    {...(item.href ? { href: item.href } : {})}
                    className="flex items-center gap-5 group"
                  >
                    <div className="w-14 h-14 bg-primary/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                      <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs text-dark/40 uppercase tracking-wider font-medium">{item.label}</p>
                      <p className="text-dark font-bold font-[family-name:var(--font-space-grotesk)] text-lg">{item.value}</p>
                    </div>
                  </Wrapper>
                );
              })}
            </div>
          </motion.div>

          {/* Right - form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              className="bg-dark p-10 lg:p-14"
              onSubmit={handleSubmit}
            >
              <h3 className="text-2xl font-bold text-white mb-8 font-[family-name:var(--font-space-grotesk)]">
                Request a Free Quote
              </h3>

              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs text-white/40 uppercase tracking-wider font-medium mb-2">
                      First Name
                    </label>
                    <input
                      ref={firstNameRef}
                      type="text"
                      placeholder="John"
                      className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-secondary outline-none transition-colors text-white placeholder:text-white/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 uppercase tracking-wider font-medium mb-2">
                      Last Name
                    </label>
                    <input
                      ref={lastNameRef}
                      type="text"
                      placeholder="Smith"
                      className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-secondary outline-none transition-colors text-white placeholder:text-white/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-white/40 uppercase tracking-wider font-medium mb-2">
                    Email
                  </label>
                  <input
                    ref={emailRef}
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-secondary outline-none transition-colors text-white placeholder:text-white/20"
                  />
                </div>

                <div>
                  <label className="block text-xs text-white/40 uppercase tracking-wider font-medium mb-2">
                    Phone
                  </label>
                  <input
                    ref={phoneRef}
                    type="tel"
                    placeholder="0400 000 000"
                    className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-secondary outline-none transition-colors text-white placeholder:text-white/20"
                  />
                </div>

                <div>
                  <label className="block text-xs text-white/40 uppercase tracking-wider font-medium mb-2">
                    Service Required
                  </label>
                  <select ref={serviceRef} className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-secondary outline-none transition-colors text-white/50 [&>option]:text-dark">
                    <option value="">Select a service</option>
                    <option>Board Upgrades</option>
                    <option>Wiring &amp; Rewiring</option>
                    <option>Safety Inspections</option>
                    <option>Air Conditioning</option>
                    <option>New Builds</option>
                    <option>Repairs &amp; Maintenance</option>
                    <option>Installations</option>
                    <option>Expert Consultations</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-white/40 uppercase tracking-wider font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    ref={messageRef}
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full px-0 py-3 bg-transparent border-b border-white/20 focus:border-secondary outline-none transition-colors resize-none text-white placeholder:text-white/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-secondary text-white py-5 font-bold text-lg transition-all hover:bg-secondary-dark font-[family-name:var(--font-space-grotesk)]"
                >
                  <Send className="w-5 h-5" />
                  Send Request
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
