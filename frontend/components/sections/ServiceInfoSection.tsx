"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Users } from "lucide-react";
import Link from "next/link";

export function ServiceInfoSection() {
  return (
    <section className="py-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm tracking-wider uppercase">
              Join Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-charcoal-700 mt-3 mb-6">
              Sunday Celebration
            </h2>
            <p className="text-charcoal-500 text-lg leading-relaxed mb-8">
              Every Sunday morning is the perfect way to start afresh and prepare 
              for a long, hard week in the city. Join us for music, worship, and 
              inspiring talks. You don&apos;t have to be a Christian to join us!
            </p>

            <div className="space-y-4">
              <div className="glass glass-hover flex items-center gap-4 p-4 rounded-2xl">
                <div className="w-12 h-12 shrink-0 bg-primary/10 rounded-full flex items-center justify-center">
                  <Clock className="text-primary" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-charcoal-700">Service Time</p>
                  <p className="text-charcoal-500">Every Sunday at 10:00 AM</p>
                </div>
              </div>

              <div className="glass glass-hover flex items-center gap-4 p-4 rounded-2xl">
                <div className="w-12 h-12 shrink-0 bg-secondary/10 rounded-full flex items-center justify-center">
                  <MapPin className="text-secondary" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-charcoal-700">Location</p>
                  <p className="text-charcoal-500">Rooftop, Hotel Shree Residency, 122, Dhuleshwar Mahadev Mandir Ln, near MI Road, C-Scheme, Jaipur 302001</p>
                </div>
              </div>

              <div className="glass glass-hover flex items-center gap-4 p-4 rounded-2xl">
                <div className="w-12 h-12 shrink-0 bg-accent/10 rounded-full flex items-center justify-center">
                  <Users className="text-accent" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-charcoal-700">Connect Groups</p>
                  <p className="text-charcoal-500">Mid-week small groups available</p>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-full shadow-lg shadow-primary/30 hover:brightness-110 transition-all"
            >
              Plan Your Visit
            </Link>
          </motion.div>

          {/* Right Content - Map/Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="glass relative rounded-3xl overflow-hidden p-2">
              <iframe
                src="https://maps.google.com/maps?q=Hotel+Shree+Residency%2C+122%2C+Dhuleshwar+Mahadev+Mandir+Ln%2C+C-Scheme%2C+Jaipur%2C+Rajasthan+302001&z=16&output=embed"
                title="Map to Hotel Shree Residency, C-Scheme, Jaipur"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl grayscale-[20%]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
