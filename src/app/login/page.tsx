import type { Metadata } from "next";
import Link from "next/link";
import { SignInForm } from "@/components/forms/SignInForm";
import { LogoMark } from "@/components/ui/Logo";
import { buildMetadata } from "@/lib/seo";
import { ctas } from "@/config/ctas";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({ title: "Log in", description: "Log in to NESJA.OS: one sign-in for every NESJA product your company uses.", path: "/login", noIndex: true });

/**
 * The canonical NESJA log-in. Customers, demo users and NESJA administrators all continue to the one NESJA sign-in
 * (hosted by NESJA.OS), then choose a product in the NESJA launcher. Visitors without an account are routed to the
 * demo and to sales instead of a dead end.
 */
export default function LoginPage() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden px-5 pb-20 pt-32">
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
      <div className="relative grid w-full max-w-4xl gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <div className="surface bg-midnight-800/80 p-8 md:p-10">
          <LogoMark className="h-10 w-10" />
          <h1 className="mt-6 text-2xl font-semibold text-cloud">Log in to NESJA.OS</h1>
          <p className="mb-8 mt-2 text-sm text-mist">One sign-in for every NESJA product your company uses. Customers, demo users and NESJA administrators all start here, then choose a product.</p>
          <SignInForm />
          <p className="mt-6 text-center text-sm text-mist"><a className="hover:text-cloud hover:underline" href={`${siteConfig.apps.signIn}/auth/forgot`}>Forgot your password?</a></p>
        </div>
        <div className="space-y-4">
          <div className="surface p-6">
            <h2 className="font-semibold text-cloud">New to NESJA?</h2>
            <p className="mt-1 text-sm text-mist">Explore NESJA.OS with synthetic data, no account needed.</p>
            <Link href={ctas.exploreDemo.href} className="mt-3 inline-block text-sm font-semibold text-teal hover:underline">{ctas.exploreDemo.label}</Link>
          </div>
          <div className="surface p-6">
            <h2 className="font-semibold text-cloud">Want a demonstration for your team?</h2>
            <p className="mt-1 text-sm text-mist">A NESJA specialist walks through your process with you.</p>
            <Link href={ctas.bookDemo.href} className="mt-3 inline-block text-sm font-semibold text-teal hover:underline">{ctas.bookDemo.label}</Link>
          </div>
          <div className="surface p-6">
            <h2 className="font-semibold text-cloud">Need an account or help signing in?</h2>
            <p className="mt-1 text-sm text-mist">Accounts are created by your company&apos;s administrator or by NESJA during onboarding.</p>
            <Link href="/contact?type=support" className="mt-3 inline-block text-sm font-semibold text-teal hover:underline">Contact us</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
