"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError("Invalid admin email or password.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-5 py-12 dark:bg-[#160E10]">
      <div className="w-full max-w-md rounded-3xl border border-gold/40 bg-cream-light p-8 shadow-card dark:border-gold/25 dark:bg-[#24181B]">
        <div className="flex items-center gap-2.5 text-maroon dark:text-gold-light">
          <Lock className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-[0.22em]">
            PrayagiFood Cakes Admin
          </span>
        </div>

        <h1 className="mt-3 font-serif text-3xl font-semibold text-maroon">
          Kitchen Sign In
        </h1>
        <p className="mt-2 text-xs text-espresso-deep/70">
          Use your <code className="font-mono">ADMIN_EMAIL</code> and{" "}
          <code className="font-mono">ADMIN_PASSWORD</code> from{" "}
          <code className="font-mono">.env</code>.
        </p>

        {error && (
          <div className="mt-4 rounded-xl border border-red-700/30 bg-red-50 px-4 py-3 text-xs text-red-900">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@sangamcakes.in"
              className="mt-1.5 w-full rounded-xl border border-gold/40 bg-cream px-3.5 py-2.5 text-sm text-espresso-deep focus:border-maroon focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-gold/40 bg-cream px-3.5 py-2.5 text-sm text-espresso-deep focus:border-maroon focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-cream transition hover:bg-maroon-dark disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In to Admin"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-terracotta hover:underline"
          >
            &larr; Back to PrayagiFood Cakes Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
