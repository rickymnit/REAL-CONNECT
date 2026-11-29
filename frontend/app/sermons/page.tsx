import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Navigation, LogOut } from "lucide-react";
import { JharokhaDivider, JalMahal } from "@/components/ui/JaipurMotifs";
import { site } from "@/lib/site";
import { InstagramLink } from "@/components/ui/Instagram";

export const metadata: Metadata = {
  title: "Sermons",
  description:
    "Watch and listen to life-changing sermons from Real Connect Church. Messages that inspire and transform.",
  // Members-only (see middleware.ts) — keep out of search results
  robots: { index: false, follow: false },
};

export default function SermonsPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm tracking-wider uppercase">
            Media
          </span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-charcoal-700 mt-3 mb-6">
            Sermons
          </h1>
          <JharokhaDivider className="mx-auto -mt-2 mb-6 w-40 h-7 text-primary/50" />
          <p className="text-charcoal-500 text-lg max-w-2xl mx-auto">
            Watch inspiring messages that transform lives and deepen your faith journey.
          </p>
        </div>

        {/* Empty state until sermons are published (avoid placeholder cards) */}
        <div className="glass relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] px-6 py-14 md:px-14 text-center">
          <JalMahal className="mx-auto mb-6 w-40 text-primary/30" />
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-charcoal-700">
            Our sermon library is on its way
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-charcoal-500 leading-relaxed">
            We&apos;re getting recorded messages ready to share here. Until then, the best
            way to hear one is in person — join us every {site.service.day} at{" "}
            {site.service.time} on the rooftop of Hotel Shree Residency.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-medium rounded-full shadow-lg shadow-primary/30 hover:brightness-110 transition-all"
            >
              Plan your visit
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a
              href={site.maps.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/70 border border-white text-primary-600 font-medium rounded-full hover:bg-white transition-colors"
            >
              <Navigation size={18} aria-hidden="true" />
              Get directions
            </a>
          </div>
          <p className="mt-6 text-sm text-charcoal-500">
            Want to know when sermons go live?{" "}
            <InstagramLink variant="link" iconSize={14} className="align-middle">
              Follow {site.instagram.handle}
            </InstagramLink>
          </p>
        </div>

        <form action="/api/sermons-logout/" method="post" className="mt-8 text-center">
          <button
            type="submit"
            className="inline-flex items-center gap-2 text-sm text-charcoal-500 hover:text-primary-600 transition-colors"
          >
            <LogOut size={14} aria-hidden="true" />
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
