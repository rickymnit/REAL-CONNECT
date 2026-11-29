"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Clock, Instagram, Facebook, Navigation } from "lucide-react";
import { InstagramLink, FacebookLink } from "@/components/ui/Instagram";
import { site } from "@/lib/site";
import { NewsletterForm } from "@/components/features/NewsletterForm";
import { JaipurSkyline } from "@/components/ui/JaipurMotifs";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/jesus", label: "About Jesus" },
  { href: "/sermons", label: "Sermons" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

const connectLinks = [
  { href: "/contact", label: "Join a Group" },
  { href: "/contact", label: "Prayer Request" },
  { href: "/contact", label: "Volunteer" },
  { href: "/contact", label: "Give" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-accent-800 via-accent-700 to-primary-900 text-white">
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[30rem] h-[30rem] rounded-full bg-primary/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -right-20 w-96 h-96 rounded-full bg-secondary/25 blur-3xl" />
      <JaipurSkyline className="absolute bottom-0 left-0 w-full aspect-[10/1] max-h-40 text-white/[0.06]" />
      {/* Main Footer */}
      <div className="relative container-custom pt-16 pb-12 md:pt-20 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-block mb-6 rounded-2xl px-4 py-3 bg-white/90 ring-1 ring-white/60 shadow-lg shadow-black/20"
              aria-label="Real Connect Church — home"
            >
              <Image
                src="/images/logo.png"
                alt="Real Connect Church"
                width={720}
                height={400}
                className="h-20 w-auto"
              />
            </Link>
            <p className="text-primary-200 text-xs font-semibold tracking-wider uppercase mb-3">
              {site.parentOrg}
            </p>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              A multicultural gospel-centred church in Jaipur where everyone belongs. 
              Come experience authentic community and grow in your faith journey.
            </p>
            <div className="flex flex-wrap gap-3">
              <InstagramLink variant="glass" className="!px-5 !py-2.5 text-sm" />
              <FacebookLink variant="glass" className="!px-5 !py-2.5 text-sm">
                Facebook
              </FacebookLink>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-primary-300 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Connected */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6">Get Connected</h3>
            <ul className="space-y-3">
              {connectLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-primary-300 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-heading font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-300 mt-0.5 shrink-0" />
                <span className="text-white/70 text-sm">
                  {site.address.venue}
                  {site.address.lines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                  <a
                    href={site.maps.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-medium text-primary-200 hover:text-white underline-offset-4 hover:underline"
                  >
                    <Navigation size={14} aria-hidden="true" />
                    Get directions
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-primary-300 shrink-0" />
                <span className="text-white/70 text-sm">
                  {site.service.day}s at {site.service.time}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram size={18} className="text-primary-300 shrink-0" aria-hidden="true" />
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 font-medium hover:text-primary-300 transition-colors text-sm"
                >
                  {site.instagram.handle}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Facebook size={18} className="text-primary-300 shrink-0" aria-hidden="true" />
                <a
                  href={site.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 font-medium hover:text-primary-300 transition-colors text-sm"
                >
                  Facebook
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-300 shrink-0" />
                <a
                  href={`mailto:${site.email}`}
                  className="text-white/70 hover:text-primary-300 transition-colors text-sm break-all"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        {/* full-width row: copy left, form right — fills the old empty right-hand space */}
        <div className="mt-12">
          <div className="glass-dark grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center rounded-3xl p-6 md:p-8">
            <div>
              <h3 className="text-lg font-heading font-semibold mb-1">Stay Updated</h3>
              <p className="text-white/70 text-sm">
                Subscribe to our newsletter for the latest sermons, events, and updates.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-white/60 hover:text-primary-300 transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-white/60 hover:text-primary-300 transition-colors text-sm"
              >
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
