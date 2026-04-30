"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { login } from "@/lib/auth";
import { useSession } from "@/lib/useSession";

export default function LoginForm() {
  const router = useRouter();
  const { session } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session) {
      router.replace("/dashboard");
    }
  }, [session, router]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const result: import("@/lib/auth").LoginResult = login(email, password);
    if (result.success === true) {
      router.replace("/dashboard");
    } else {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-(--color-bg) px-5 py-6">
      <div className="w-full max-w-[400px]">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-[14px] bg-(--color-accent)">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9 12l2 2 4-4"
                stroke="#fff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="3"
                y="4"
                width="18"
                height="18"
                rx="4"
                stroke="#fff"
                strokeWidth="2"
              />
              <path
                d="M8 2v4M16 2v4"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1 className="mb-1.5 font-(--font-display) text-2xl font-bold text-(--color-text-primary)">
            Welcome back
          </h1>
          <p className="font-(--font-mono) text-[0.75rem] text-(--color-text-muted)">
            Log in to your Habit Tracker
          </p>
        </div>

        {/* Form card */}
        <div className="rounded-2xl border border-(--color-border) bg-(--color-surface) px-6 py-7">
          <form onSubmit={handleSubmit}>
            {error && (
              <div
                role="alert"
                className="mb-5 rounded-lg border border-[rgba(233,79,55,0.3)] bg-(--color-accent-muted) px-3.5 py-2.5 font-(--font-mono) text-[0.75rem] text-(--color-accent)"
              >
                {error}
              </div>
            )}

            <div className="mb-4">
              <label
                htmlFor="login-email"
                className="mb-1.5 block font-(--font-mono) text-[0.7rem] uppercase tracking-wider text-(--color-text-muted)"
              >
                Email
              </label>
              <input
                id="login-email"
                data-testid="auth-login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-(--color-border) bg-(--color-bg) px-3 py-2 text-sm text-(--color-text-primary) outline-none focus:border-(--color-accent)"
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="login-password"
                className="mb-1.5 block font-(--font-mono) text-[0.7rem] uppercase tracking-wider text-(--color-text-muted)"
              >
                Password
              </label>
              <input
                id="login-password"
                data-testid="auth-login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-(--color-border) bg-(--color-bg) px-3 py-2 text-sm text-(--color-text-primary) outline-none focus:border-(--color-accent)"
              />
            </div>

            <button
              type="submit"
              data-testid="auth-login-submit"
              disabled={loading}
              className="w-full cursor-pointer rounded-lg bg-(--color-accent) py-2.5 font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Logging in…" : "Log in"}
            </button>
          </form>
        </div>

        <p className="mt-5 text-center font-(--font-mono) text-[0.75rem] text-(--color-text-muted)">
          No account?{" "}
          <Link
            href="/signup"
            className="font-medium text-(--color-accent) no-underline hover:underline"
          >
            Sign up
          </Link>
        </p>

        <div className="mt-4 flex justify-center">
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
