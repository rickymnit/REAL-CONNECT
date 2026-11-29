"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { JharokhaDivider } from "@/components/ui/JaipurMotifs";

const testimonials = [
  {
    quote: "Real Connect Church has been a place where I found genuine community and grew deeper in my faith. The welcoming atmosphere made me feel at home from day one.",
    name: "Ebron",
    role: "Church Member",
  },
  {
    quote: "Being part of this church has transformed my understanding of God's love. The sermons are practical and relevant to everyday life in the city.",
    name: "Ethel",
    role: "Youth ministry volunteer",
  },
  {
    quote: "I came searching for belonging and found a family. Real Connect lives up to its name - it's a place where real connections are made.",
    name: "Joshua Sahay",
    role: "Youth Leader",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-accent-700 via-accent-600 to-primary-800">
      {/* glow blobs for the glass to blur over */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 w-[28rem] h-[28rem] rounded-full bg-secondary/40 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 jaali-pattern opacity-[0.05]" />
      <div className="relative container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-200 font-medium text-sm tracking-wider uppercase">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mt-3">
            Stories of Transformation
          </h2>
          <JharokhaDivider className="mx-auto mt-4 w-40 h-7 text-primary-200/50" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div className="glass-dark p-8 rounded-3xl h-full transition-transform duration-300 hover:-translate-y-1.5">
                <Quote className="text-primary-300 mb-6" size={32} />
                <p className="text-white/90 leading-relaxed mb-8">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-br from-primary-300 to-secondary flex items-center justify-center ring-2 ring-white/40 font-heading text-lg text-white"
                    aria-hidden="true"
                  >
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{testimonial.name}</p>
                    <p className="text-white/70 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
