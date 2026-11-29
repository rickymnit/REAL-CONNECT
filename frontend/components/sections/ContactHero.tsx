"use client";

import { motion } from "framer-motion";
import { InstagramLink, FacebookLink } from "@/components/ui/Instagram";
import { site } from "@/lib/site";
import { HawaMahal, Kite, JharokhaDivider } from "@/components/ui/JaipurMotifs";

export function ContactHero() {
  return (
    <section className="relative pt-32 pb-12 overflow-hidden">
      <HawaMahal className="absolute bottom-8 right-[6%] hidden lg:block w-36 text-primary/15" />
      <div className="absolute top-36 left-[9%] hidden lg:block">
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
            Get in Touch
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-charcoal-700 mt-3 mb-6">
            Let&apos;s Connect
          </h1>
          <JharokhaDivider className="mx-auto -mt-2 mb-6 w-40 h-7 text-primary/50" />
          <p className="text-xl text-charcoal-500 leading-relaxed">
            We&apos;d love to hear from you. Whether you have questions, prayer requests, 
            or just want to say hello, reach out to us.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <InstagramLink variant="solid" href={site.instagram.dm} className="px-7 py-3.5">
              Message us on Instagram
            </InstagramLink>
            <InstagramLink variant="light" className="px-7 py-3.5" />
            <FacebookLink variant="light" className="px-7 py-3.5" />
          </div>
          <p className="mt-3 text-sm text-charcoal-500">Instagram is the quickest way to reach us.</p>
        </motion.div>
      </div>
    </section>
  );
}
