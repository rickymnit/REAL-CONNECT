"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import { InstagramLink } from "@/components/ui/Instagram";
import { HawaMahal, JalMahal, Kite } from "@/components/ui/JaipurMotifs";

// Decorative tiles for the profile card (illustrations, not fake posts)
const tiles = [
  { Motif: HawaMahal, bg: "from-primary-300 to-primary" },
  { Motif: Kite, bg: "from-secondary-300 to-secondary" },
  { Motif: JalMahal, bg: "from-accent-300 to-accent" },
];

/** Instagram is the church's main channel — this is the homepage invitation to connect there. */
export function InstagramSection() {
  return (
    <section className="py-20" aria-labelledby="instagram-heading">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center rounded-[2rem] p-6 sm:p-10 lg:p-14"
        >
          {/* Copy + actions */}
          <div>
            <span className="inline-flex items-center gap-2 text-primary font-medium text-sm tracking-wider uppercase">
              <Instagram size={16} aria-hidden="true" />
              Stay connected
            </span>
            <h2
              id="instagram-heading"
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-charcoal-700 mt-3"
            >
              Let&apos;s connect on Instagram
            </h2>
            <p className="mt-5 text-charcoal-500 text-lg leading-relaxed">
              Instagram is where our church family keeps in touch. Follow along for
              Sunday updates, event news and moments from our community — or send us a
              message. We&apos;d love to hear from you.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <InstagramLink variant="solid" className="px-7 py-3.5" />
              <InstagramLink variant="light" href={site.instagram.dm} className="px-7 py-3.5">
                <span className="sr-only">Instagram: </span>Message us
              </InstagramLink>
            </div>
          </div>

          {/* Stylised profile card */}
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${site.instagram.handle} on Instagram`}
            className="group mx-auto w-full max-w-sm"
          >
            <div className="glass-strong rounded-[1.75rem] p-5 transition-transform duration-300 group-hover:-translate-y-1.5">
              <div className="flex items-center gap-4">
                {/* story-style gradient ring */}
                <div className="rounded-full p-[3px] bg-gradient-to-tr from-[#D9822B] via-secondary to-primary">
                  <div className="rounded-full bg-white p-1.5">
                    <Image
                      src="/images/logo.png"
                      alt=""
                      width={720}
                      height={400}
                      className="h-12 w-12 rounded-full object-cover object-left"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-charcoal-800 truncate">{site.instagram.handle.slice(1)}</p>
                  <p className="text-sm text-charcoal-500">{site.name} · Jaipur</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-1.5">
                {tiles.map(({ Motif, bg }, i) => (
                  <div
                    key={i}
                    className={`relative aspect-square overflow-hidden rounded-xl bg-gradient-to-br ${bg}`}
                    aria-hidden="true"
                  >
                    <div className="absolute inset-0 jaali-pattern opacity-[0.15]" />
                    <Motif className="absolute inset-0 m-auto w-3/4 h-3/4 text-white/70" />
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <span className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-secondary py-2.5 text-sm font-semibold text-white">
                  <Instagram size={16} aria-hidden="true" />
                  Follow
                </span>
                <span className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/80 border border-primary/10 py-2.5 text-sm font-semibold text-charcoal-700">
                  <MessageCircle size={16} aria-hidden="true" />
                  Message
                </span>
              </div>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
