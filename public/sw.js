const CACHE_NAME = "habit-tracker-v1";

const APP_SHELL = [
	"/",
	"/login",
	"/signup",
	"/dashboard",
	"/manifest.json",
	"/icons/icon-192.png",
	"/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
	event.waitUntil(
		caches
			.open(CACHE_NAME)
			.then((cache) => cache.addAll(APP_SHELL))
			.then(() => self.skipWaiting()),
	);
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		caches
			.keys()
			.then((keys) =>
				Promise.all(
					keys
						.filter((key) => key !== CACHE_NAME)
						.map((key) => caches.delete(key)),
				),
			)
			.then(() => self.clients.claim()),
	);
});

self.addEventListener("fetch", (event) => {
	if (event.request.method !== "GET") return;

	const url = new URL(event.request.url);
	if (!url.protocol.startsWith("http")) return;

	const isDocument = event.request.headers.get("accept")?.includes("text/html");

	event.respondWith(
		(async () => {
			if (isDocument) {
				// Network-first for HTML pages (dashboard, login, etc.)
				try {
					const networkRes = await fetch(event.request);
					if (networkRes.ok && url.origin === self.location.origin) {
						const clone = networkRes.clone();
						caches
							.open(CACHE_NAME)
							.then((cache) => cache.put(event.request, clone));
					}
					return networkRes;
				} catch {
					return (
						caches.match(event.request) ??
						new Response("Offline", { status: 503 })
					);
				}
			} else {
				// Cache-first for static assets
				const cached = await caches.match(event.request);
				return cached || fetch(event.request);
			}
		})(),
	);
});
