"use client";

import { motion } from "framer-motion";
import { Video, Users, Calendar } from "lucide-react";
import Link from "next/link";
import { JharokhaDivider } from "@/components/ui/JaipurMotifs";

const features = [
  {
    icon: Video,
    title: "Sermons",
    description: "Watch inspiring messages that transform lives and deepen your faith journey.",
    link: "/sermons",
    color: "primary",
  },
  {
    icon: Users,
    title: "Community",
    description: "Join connect groups and build meaningful relationships with fellow believers.",
    link: "/contact",
    color: "secondary",
  },
  {
    icon: Calendar,
    title: "Events",
    description: "Participate in special events, outreach programs, and church activities.",
    link: "/events",
    color: "accent",
  },
];

export function FeaturesSection() {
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
            Get Involved
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-charcoal-700 mt-3">
            Experience Real Connect
          </h2>
          <JharokhaDivider className="mx-auto mt-4 w-40 h-7 text-primary/50" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={feature.link} className="group block">
                <div className="glass glass-hover p-5 md:p-8 rounded-3xl h-full flex md:block gap-4 items-start">
                  <div
                    className={`w-12 h-12 md:w-16 md:h-16 shrink-0 rounded-2xl flex items-center justify-center md:mb-6 ${
                      feature.color === "primary"
                        ? "bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-primary/20"
                        : feature.color === "secondary"
                        ? "bg-gradient-to-br from-secondary/20 to-secondary/5 text-secondary ring-1 ring-secondary/20"
                        : "bg-gradient-to-br from-accent/20 to-accent/5 text-accent ring-1 ring-accent/20"
                    }`}
                  >
                    <feature.icon className="w-6 h-6 md:w-8 md:h-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg md:text-xl font-heading font-bold text-charcoal-700 mb-1 md:mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-charcoal-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
