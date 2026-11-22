"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Navigation } from "lucide-react";
import heroImage from "./hero-image.jpeg";
import { site } from "@/lib/site";
import { JaipurSkyline, Kite } from "@/components/ui/JaipurMotifs";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroImage.src})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-accent-900/70 via-accent-800/45 to-accent-900/80" />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-secondary/25 mix-blend-soft-light" />
      </div>

      {/* Jaipur accents — deliberately faint */}
      <JaipurSkyline className="absolute bottom-0 left-0 z-[1] w-full aspect-[10/1] max-h-36 text-white/10" />
      <div className="absolute top-32 right-[9%] z-[1] hidden md:block">
        <Kite className="kite-drift w-8 h-14 text-primary-200/50" />
      </div>
      <div className="absolute top-52 right-[17%] z-[1] hidden md:block">
        <Kite className="kite-drift-slow w-5 h-9 text-secondary-200/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="glass-dark inline-block px-5 py-2 rounded-full text-white text-sm font-medium mb-6">
              Welcome to Real Connect Church
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight"
          >
            You Belong
            <span className="block bg-gradient-to-r from-primary-200 via-primary-300 to-secondary-200 bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(227,136,122,0.35)]">
              Here
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            A multicultural Christian church in Jaipur where everyone is welcome. 
            You may not believe everything, but you can always belong.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-full shadow-xl shadow-primary/40 hover:brightness-110 transition-all hover:scale-105"
            >
              Visit Us This Sunday
              <ArrowRight size={18} />
            </Link>
            <a
              href={site.maps.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-dark inline-flex items-center gap-2 px-8 py-4 text-white font-medium rounded-full hover:bg-white/20 transition-all"
            >
              <Navigation size={18} aria-hidden="true" />
              Get Directions
            </a>
          </motion.div>

          {/* Service Time Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass-dark mt-16 inline-flex items-center gap-3 px-6 py-3 rounded-full"
          >
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-sm">
              {site.service.day}s <span className="text-white font-semibold">{site.service.time}</span>
              <span className="hidden sm:inline"> · {site.address.short.replace(", Jaipur", "")}</span>
            </span>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-1.5 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
