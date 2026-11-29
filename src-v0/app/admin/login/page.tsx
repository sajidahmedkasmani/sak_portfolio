import Link from "next/link";
import { login } from "../actions";
import PasswordField from "../PasswordField";

export const metadata = { title: "Admin login", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Brand panel */}
      <div className="pf-accent-bg text-white relative overflow-hidden flex flex-col justify-between p-8 md:p-12 min-h-[18rem]">
        <p className="pf-display font-bold text-xl relative z-10">Sajid Ahmed's Portfolio CMS</p>
        <div className="relative z-10 max-w-md">
          <h1 className="pf-display font-extrabold text-4xl md:text-6xl leading-[1.02]">Your site, your control.</h1>
          <p className="text-white/80 text-lg mt-5 hidden sm:block">Update your profile, links, projects and experience. Changes go live the moment you save.</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/profile.webp" alt="" aria-hidden="true" className="hidden lg:block absolute right-0 bottom-0 h-[78%] w-auto object-contain object-bottom opacity-95" />
      </div>

      {/* Form */}
      <div className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-sm">
          <h2 className="pf-display font-bold text-3xl">Log in</h2>
          <p className="pf-muted mt-2">Enter your admin password to continue.</p>

          <form action={login} className="mt-8 space-y-4">
            <PasswordField />
            {error && (
              <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                That password is wrong. Try again.
              </p>
            )}
            <button type="submit" className="pf-btn pf-ink-bg text-white font-semibold w-full py-4 rounded-xl hover:opacity-90">Log in</button>
          </form>

          <Link href="/" className="inline-block mt-8 text-sm font-medium pf-muted hover:text-[color:var(--ink)]">Back to site</Link>
        </div>
      </div>
    </div>
  );
}
