"use client";

import { motion } from "framer-motion";

const team = [
  {
    name: "Paul & Esther",
    role: "Lead Planter",
    bio: "Peterkin Paul works as the HR Manager cum life skills trainer at a reputed school in Jaipur. He comes with years of experience in counseling teenagers and young professionals in life skills. He is married to Esther who works as a Music Teacher and they have two kids.",
    image: "https://images.unsplash.com/photo-1609234656388-0ff363383899?w=400&h=500&fit=crop",
  },
  {
    name: "Brian & Liz",
    role: "Associate Pastors and Connect Group Leaders",
    bio: "Brian is a Director at an IT firm, while Liz is a senior marketing executive. They are married and blessed with a daughter.\n\nTogether, they serve as Associate Pastors of the church and lead a Connect Group. They are passionate worshippers with a deep love for God and a heart for building meaningful relationships, nurturing spiritual growth, and serving the church community.",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&h=500&fit=crop",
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
              <div
                className="aspect-[4/3] bg-cover bg-center"
                style={{ backgroundImage: `url(${member.image})` }}
              />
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
