"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Instagram, Facebook } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { HawaMahal } from "@/components/ui/JaipurMotifs";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/jesus", label: "Jesus" },
  { href: "/sermons", label: "Sermons" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Connect" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  // trailingSlash is on in next.config, so "/about/" must match "/about"
  const isActive = (href: string) =>
    (pathname?.replace(/\/+$/, "") || "/") === (href.replace(/\/+$/, "") || "/");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Mobile menu: lock background scroll and close on Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMobileMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled ? "pt-2" : "pt-4"
        )}
      >
        <div className="container-custom">
          <nav
            aria-label="Main"
            className={cn(
              "glass-pink flex items-center justify-between rounded-full transition-all duration-300",
              isScrolled ? "pl-4 pr-2 py-1.5" : "pl-4 pr-2.5 py-2"
            )}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0" aria-label="Real Connect Church — home">
              <Image
                src="/images/logo.png"
                alt="Real Connect Church"
                width={720}
                height={400}
                priority
                className={cn(
                  "w-auto transition-all duration-300",
                  isScrolled ? "h-11 md:h-12" : "h-12 md:h-14"
                )}
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-full transition-all",
                    isActive(link.href)
                      ? "bg-white/80 text-primary-600 shadow-sm shadow-primary/20"
                      : "text-charcoal-800 hover:text-primary-600 hover:bg-white/50"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-2">
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${site.instagram.handle} on Instagram`}
                title={`Follow ${site.instagram.handle}`}
                className="w-10 h-10 rounded-full flex items-center justify-center text-secondary bg-white/60 border border-white/80 hover:bg-white hover:text-primary-600 hover:scale-105 transition-all"
              >
                <Instagram size={19} aria-hidden="true" />
              </a>
              <a
                href={site.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                title="Follow us on Facebook"
                className="w-10 h-10 rounded-full flex items-center justify-center text-secondary bg-white/60 border border-white/80 hover:bg-white hover:text-primary-600 hover:scale-105 transition-all"
              >
                <Facebook size={19} aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium rounded-full shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:brightness-110 transition-all"
              >
                Visit Us
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-full text-charcoal-700 hover:bg-white/70 transition-colors"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-accent-900/30 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="glass-pink fixed top-3 right-3 bottom-3 w-[290px] rounded-3xl z-50 lg:hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <Image
                    src="/images/logo.png"
                    alt="Real Connect Church"
                    width={720}
                    height={400}
                    className="h-12 w-auto"
                  />
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-full text-charcoal-500 hover:text-charcoal-700 hover:bg-white/70" aria-label="Close menu"
                  >
                    <X size={24} />
                  </button>
                </div>

                <nav className="flex flex-col gap-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={cn(
                          "block py-3 px-4 text-lg font-medium rounded-lg transition-colors",
                          isActive(link.href)
                            ? "bg-white/80 text-primary-600 shadow-sm shadow-primary/20"
                            : "text-charcoal-800 hover:bg-white/50"
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div className="mt-8 pt-8 border-t border-white/60">
                  <Link
                    href="/contact"
                    className="block w-full text-center py-3 px-4 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-full shadow-lg shadow-primary/30 hover:brightness-110 transition-all"
                  >
                    Visit Us This Sunday
                  </Link>
                  <a
                    href={site.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-2 py-3 px-4 rounded-full bg-white/70 border border-white text-primary-600 font-medium hover:bg-white transition-colors"
                  >
                    <Instagram size={18} aria-hidden="true" />
                    Follow {site.instagram.handle}
                  </a>
                  <a
                    href={site.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-2 py-3 px-4 rounded-full bg-white/70 border border-white text-primary-600 font-medium hover:bg-white transition-colors"
                  >
                    <Facebook size={18} aria-hidden="true" />
                    Follow us on Facebook
                  </a>
                </div>

                <HawaMahal className="mx-auto mt-10 w-32 text-primary/20" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
