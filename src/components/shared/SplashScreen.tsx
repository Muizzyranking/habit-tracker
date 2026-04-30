"use client";

interface SplashScreenProps {
  visible?: boolean;
}

export default function SplashScreen({ visible = true }: SplashScreenProps) {
  if (!visible) return null;

  return (
    <div
      data-testid="splash-screen"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[var(--color-bg)]"
    >
      {/* Logo mark */}
      <div className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-[var(--color-accent)]">
        <svg
          width="34"
          height="34"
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

      {/* App name */}
      <div className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)] font-[family-name:var(--font-display)]">
        Habit Tracker
      </div>

      {/* Tagline */}
      <div className="text-[0.65rem] uppercase tracking-[0.15em] text-[var(--color-text-muted)] font-[family-name:var(--font-mono)]">
        build better days
      </div>

      {/* Loader dots */}
      <div className="mt-2 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] opacity-30 animate-pulse-custom"
            style={{
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
      <style jsx>{`
        @keyframes pulse-custom {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
        .animate-pulse-custom {
          animation: pulse-custom 1.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
