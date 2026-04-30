"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { signup } from "@/lib/auth";
import { useSession } from "@/lib/useSession";

export default function SignupForm() {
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
		const result: import("@/lib/auth").SignupResult = signup(email, password);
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
						<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
							<path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
							<rect x="3" y="4" width="18" height="18" rx="4" stroke="#fff" strokeWidth="2" />
							<path d="M8 2v4M16 2v4" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
						</svg>
					</div>
					<h1 className="mb-1.5 font-(--font-display) text-2xl font-bold text-(--color-text-primary)">
						Get started
					</h1>
					<p className="font-(--font-mono) text-xs text-(--color-text-muted)">
						Create your Habit Tracker account
					</p>
				</div>

				{/* Form card */}
				<div className="rounded-2xl border border-(--color-border) bg-(--color-surface) px-6 py-7">
					{error && (
						<div
							role="alert"
							className="mb-5 rounded-lg border border-[rgba(233,79,55,0.3)] bg-(--color-accent-muted) px-3.5 py-2.5 font-(--font-mono) text-xs text-(--color-accent)"
						>
							{error}
						</div>
					)}

					<form onSubmit={handleSubmit}>
						<div className="mb-4">
							<label htmlFor="signup-email" className="mb-1.5 block text-xs font-medium text-(--color-text-muted)">
								Email
							</label>
							<input
								id="signup-email"
								data-testid="auth-signup-email"
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder="you@example.com"
								autoComplete="email"
								className="w-full rounded-lg border border-(--color-border) bg-(--color-bg) px-3 py-2 text-sm text-(--color-text-primary) placeholder:text-(--color-text-muted) focus:border-(--color-accent) focus:outline-none"
							/>
						</div>

						<div className="mb-6">
							<label htmlFor="signup-password" className="mb-1.5 block text-xs font-medium text-(--color-text-muted)">
								Password
							</label>
							<input
								id="signup-password"
								data-testid="auth-signup-password"
								type="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								placeholder="••••••••"
								autoComplete="new-password"
								className="w-full rounded-lg border border-(--color-border) bg-(--color-bg) px-3 py-2 text-sm text-(--color-text-primary) placeholder:text-(--color-text-muted) focus:border-(--color-accent) focus:outline-none"
							/>
						</div>

						<button
							type="submit"
							data-testid="auth-signup-submit"
							disabled={loading}
							className="w-full rounded-lg bg-(--color-accent) py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
						>
							{loading ? "Creating account…" : "Create account"}
						</button>
					</form>
				</div>

				<p className="mt-5 text-center font-(--font-mono) text-xs text-(--color-text-muted)">
					Already have an account?{" "}
					<Link
						href="/login"
						className="font-medium text-(--color-accent) no-underline hover:underline"
					>
						Log in
					</Link>
				</p>

				<div className="mt-4 flex justify-center">
					<ThemeToggle />
				</div>
			</div>
		</div>
	);
}
