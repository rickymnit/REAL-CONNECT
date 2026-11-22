"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HawaMahal, Kite } from "@/components/ui/JaipurMotifs";
import { InstagramLink } from "@/components/ui/Instagram";
import { site } from "@/lib/site";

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
          <HawaMahal className="absolute -bottom-1 right-4 md:right-10 w-32 md:w-48 text-white/15" />
          <Kite className="kite-drift absolute top-8 left-8 md:left-14 hidden sm:block w-7 h-12 text-white/30" />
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
            <InstagramLink variant="glass" href={site.instagram.dm} className="px-8 py-4">
              Say hi on Instagram
            </InstagramLink>
          </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
