import { Metadata } from "next";
import { Lock } from "lucide-react";
import { JharokhaDivider } from "@/components/ui/JaipurMotifs";
import { InstagramLink } from "@/components/ui/Instagram";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sermons — Members Login",
  robots: { index: false, follow: false },
};

export default function SermonsLoginPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const hasError = searchParams.error === "1";

  return (
    <div className="pt-32 pb-20">
      <div className="container-custom">
        <div className="glass mx-auto max-w-md rounded-[2rem] px-6 py-12 md:px-10 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/30">
            <Lock size={24} aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-heading font-bold text-charcoal-700">Sermons</h1>
          <JharokhaDivider className="mx-auto mt-3 mb-4 w-32 h-6 text-primary/50" />
          <p className="text-charcoal-500 leading-relaxed">
            Our sermon library is for the {site.name} family. Enter the church password to continue.
          </p>

          <form action="/api/sermons-login/" method="post" className="mt-8 text-left">
            <label htmlFor="password" className="block text-sm font-medium text-charcoal-700 mb-2">
              Church password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoFocus
              autoComplete="current-password"
              aria-invalid={hasError || undefined}
              aria-describedby={hasError ? "password-error" : undefined}
              className="w-full rounded-full border border-white bg-white/80 px-5 py-3 text-charcoal-700 outline-none focus:ring-2 focus:ring-primary/50"
            />
            {hasError && (
              <p id="password-error" role="alert" className="mt-2 text-sm text-red-600">
                That password isn&apos;t right. Please try again.
              </p>
            )}
            <button
              type="submit"
              className="mt-5 w-full rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-3.5 font-medium text-white shadow-lg shadow-primary/30 transition-all hover:brightness-110"
            >
              Enter
            </button>
          </form>

          <p className="mt-6 text-sm text-charcoal-500">
            Don&apos;t have the password?{" "}
            <InstagramLink variant="link" href={site.instagram.dm} iconSize={14} className="align-middle">
              Message us
            </InstagramLink>
          </p>
        </div>
      </div>
    </div>
  );
}
