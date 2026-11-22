"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-primary-500 to-secondary px-6 py-16 md:px-16 text-center shadow-2xl shadow-primary/30"
        >
          <div className="pointer-events-none absolute -top-20 -right-10 w-72 h-72 rounded-full bg-white/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 w-80 h-80 rounded-full bg-accent/40 blur-3xl" />
          <div className="relative">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Ready to Visit?
          </h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-10">
            We&apos;d love to meet you! Join us this Sunday and experience the warmth 
            of our community. Everyone is welcome, no matter where you are in your faith journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="glass-strong inline-flex items-center justify-center gap-2 px-8 py-4 text-primary-600 font-semibold rounded-full hover:bg-white transition-colors"
            >
              Plan Your Visit
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/about"
              className="glass-dark inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-medium rounded-full hover:bg-white/20 transition-colors"
            >
              Learn More About Us
            </Link>
          </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
