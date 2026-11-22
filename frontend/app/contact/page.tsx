import { Metadata } from "next";
import { ContactHero } from "@/components/sections/ContactHero";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactInfo } from "@/components/sections/ContactInfo";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Plan your visit to Real Connect Church in C-Scheme, Jaipur — Sundays at 10:00 AM. Get directions or send us a message.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      {/* Visitors mostly want "where & when" first; the form comes second */}
      <ContactInfo />
      <ContactFormSection />
    </>
  );
}
