import type { Session } from "@/types/auth";
import { STORAGE_KEYS } from "./constants";

// ─── cached snapshot ───────────────────────────────────────────────────────
let cachedSession: Session | null = null;
let cachedRaw: string | null = null;

function readSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    // Only re-parse if the raw string actually changed
    if (raw === cachedRaw) return cachedSession;
    cachedRaw = raw;
    cachedSession = raw ? (JSON.parse(raw) as Session) : null;
    return cachedSession;
  } catch {
    return null;
  }
}

// ─── subscribers ──────────────────────────────────────────────────────────
type Listener = () => void;
const listeners = new Set<Listener>();

function emit() {
  for (const l of listeners) l();
}

// ─── public store API ─────────────────────────────────────────────────────
export const sessionStore = {
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  getSnapshot(): Session | null {
    return readSession();
  },

  getServerSnapshot(): Session | null {
    return null;
  },

  set(session: Session): void {
    if (typeof window === "undefined") return;
    const raw = JSON.stringify(session);
    localStorage.setItem(STORAGE_KEYS.SESSION, raw);
    cachedRaw = raw;
    cachedSession = session;
    emit();
  },

  clear(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    cachedRaw = null;
    cachedSession = null;
    emit();
  },
};

// ─── cross-tab sync ───────────────────────────────────────────────────────
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEYS.SESSION) {
      // Invalidate cache so next getSnapshot re-reads
      cachedRaw = undefined as unknown as null;
      emit();
    }
  });
}
