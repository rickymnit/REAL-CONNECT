"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HawaMahal } from "@/components/ui/JaipurMotifs";

type Leader = {
  name: string;
  initials: string;
  role: string;
  bio: string;
  /** Real photo path, e.g. "/images/team/brian-liz.jpg". Leave empty to show the monogram. */
  image?: string;
};

const team: Leader[] = [
  {
    name: "Paul & Esther",
    initials: "P & E",
    role: "Lead Planter",
    bio: "Peterkin Paul works as the HR Manager cum life skills trainer at a reputed school in Jaipur. He comes with years of experience in counseling teenagers and young professionals in life skills. He is married to Esther who works as a Music Teacher and they have two kids.",
  },
  {
    name: "Brian & Liz",
    initials: "B & L",
    role: "Associate Pastors and Connect Group Leaders",
    bio: "Brian is a Director at an IT firm, while Liz is a senior marketing executive. They are married and blessed with a daughter.\n\nTogether, they serve as Associate Pastors of the church and lead a Connect Group. They are passionate worshippers with a deep love for God and a heart for building meaningful relationships, nurturing spiritual growth, and serving the church community.",
  },
];

export function TeamSection() {
  return (
    <section className="py-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-wider uppercase">
            Leadership
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal-700 mt-3">
            Meet Our Team
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass glass-hover rounded-3xl overflow-hidden"
            >
              {member.image ? (
                <div className="relative aspect-[4/3]">
                  <Image src={member.image} alt={member.name} fill className="object-cover" sizes="(min-width: 768px) 28rem, 100vw" />
                </div>
              ) : (
                // Monogram until a real photo is provided — never stock faces for named people
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary-300 via-primary to-secondary">
                  <div className="absolute inset-0 jaali-pattern opacity-[0.12]" aria-hidden="true" />
                  <HawaMahal className="absolute -bottom-2 -right-4 w-40 text-white/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-heading italic text-6xl md:text-7xl text-white drop-shadow-sm" aria-hidden="true">
                      {member.initials}
                    </span>
                  </div>
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-charcoal-700 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary font-medium text-sm mb-4">
                  {member.role}
                </p>
                <div className="space-y-3">
                  {member.bio.split("\n\n").map((para, i) => (
                    <p key={i} className="text-charcoal-500 text-sm leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
