"use client";
import { useSyncExternalStore } from "react";
import { sessionStore } from "./store";

export function useSession() {
	const session = useSyncExternalStore(
		sessionStore.subscribe,
		sessionStore.getSnapshot,
		sessionStore.getServerSnapshot,
	);
	return { session };
}
