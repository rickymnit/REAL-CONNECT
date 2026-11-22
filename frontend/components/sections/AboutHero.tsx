"use client";

import { motion } from "framer-motion";
import { JalMahal, Kite, JharokhaDivider } from "@/components/ui/JaipurMotifs";

export function AboutHero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <JalMahal className="absolute top-32 left-[5%] hidden lg:block w-40 text-primary/15" />
      <div className="absolute top-36 right-[10%] hidden lg:block">
        <Kite className="kite-drift w-7 h-12 text-secondary/30" />
      </div>
      <div className="relative container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="text-primary font-medium text-sm tracking-wider uppercase">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-charcoal-700 mt-3 mb-6">
            Who We Are
          </h1>
          <JharokhaDivider className="mx-auto -mt-2 mb-6 w-40 h-7 text-primary/50" />
          <p className="text-xl text-charcoal-500 leading-relaxed">
            Real Connect Church is a multicultural Christian community in Jaipur 
            where people from different walks of life come together to worship Jesus 
            and grow in His love.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
