"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Mail, Navigation, Users, Instagram, Facebook } from "lucide-react";
import { site } from "@/lib/site";

const rows = [
  {
    icon: Clock,
    tone: "bg-primary/10 text-primary",
    label: "Sunday Service",
    body: <>Every {site.service.day} at {site.service.time}</>,
  },
  {
    icon: Users,
    tone: "bg-secondary/10 text-secondary",
    label: "Connect Groups",
    body: <>{site.connectGroups}</>,
  },
  {
    icon: MapPin,
    tone: "bg-accent/10 text-accent",
    label: "Where we meet",
    body: (
      <>
        {site.address.venue}
        {site.address.lines.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </>
    ),
  },
  {
    icon: Instagram,
    tone: "bg-gradient-to-br from-primary to-secondary text-white",
    label: "Instagram (quickest)",
    body: (
      <a
        href={site.instagram.url}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-primary-600 underline-offset-4 hover:underline"
      >
        {site.instagram.handle}
      </a>
    ),
  },
  {
    icon: Facebook,
    tone: "bg-secondary/10 text-secondary",
    label: "Facebook",
    body: (
      <a
        href={site.facebook.url}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-primary-600 underline-offset-4 hover:underline"
      >
        Real Connect Church
      </a>
    ),
  },
  {
    icon: Mail,
    tone: "bg-primary/10 text-primary",
    label: "Email",
    body: (
      <a href={`mailto:${site.email}`} className="underline-offset-4 hover:text-primary-600 hover:underline">
        {site.email}
      </a>
    ),
  },
];

/** "Plan your visit" — when, where, directions and map, before the contact form. */
export function ContactInfo() {
  return (
    <section className="pb-8 md:pb-12" aria-labelledby="visit-heading">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass grid grid-cols-1 lg:grid-cols-5 gap-2 rounded-[2rem] p-2"
        >
          <div className="lg:col-span-2 p-6 md:p-8">
            <h2 id="visit-heading" className="text-2xl md:text-3xl font-heading font-bold text-charcoal-700">
              Plan your visit
            </h2>
            <p className="mt-2 text-charcoal-500">
              Come as you are — you don&apos;t have to be a Christian to join us.
            </p>

            <dl className="mt-8 space-y-5">
              {rows.map(({ icon: Icon, tone, label, body }) => (
                <div key={label} className="flex gap-4">
                  <div className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center ${tone}`}>
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-charcoal-700">{label}</dt>
                    <dd className="text-charcoal-500 leading-relaxed">{body}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <a
              href={site.maps.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-full shadow-lg shadow-primary/30 hover:brightness-110 transition-all"
            >
              <Navigation size={18} aria-hidden="true" />
              Get directions
            </a>
          </div>

          <div className="lg:col-span-3 min-h-[280px] md:min-h-[380px] overflow-hidden rounded-[1.6rem]">
            <iframe
              src={site.maps.embed}
              title={`Map to ${site.address.short}`}
              className="h-full w-full min-h-[280px] md:min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
