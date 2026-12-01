/// <reference types="@sveltejs/kit" />
/// <reference no-default-lib="true"/>
/// <reference lib="esnext" />
/// <reference lib="webworker" />

import { immutable, assets } from '$app/manifest';
import { version } from '$app/env';

type ManifestAsset = string | { path: string };

const sw = self as unknown as ServiceWorkerGlobalScope;
const CACHE = `porto-hisyam-cache-${version}`;
const RUNTIME_CACHE = `porto-hisyam-runtime-${version}`;

// Exclude heavy demo sub-apps, large PDFs, videos, and uncompressed backup images from initial precache
const PRECACHE_EXCLUDE_PREFIXES = ['/apps/', '/images/'];
const PRECACHE_EXCLUDE_EXTENSIONS = ['.pdf', '.mp4', '.mov', '.webm'];
const PRECACHE_EXCLUDE_FILES = new Set([
	'/logo_square.png',
	'/logo_hisyam.png',
	'/og-image.jpg',
	'/og-image.png',
	'/manifest.webmanifest'
]);

const normalizeAssetPath = (entry: ManifestAsset): string => {
	const raw = typeof entry === 'string' ? entry : entry.path;
	const withSlash = raw.startsWith('/') ? raw : `/${raw}`;
	return encodeURI(withSlash);
};

const immutablePaths = (immutable as ManifestAsset[]).map(normalizeAssetPath);
const filteredAssetPaths = (assets as ManifestAsset[])
	.map(normalizeAssetPath)
	.filter((pathname) => {
		const decoded = decodeURIComponent(pathname);
		if (PRECACHE_EXCLUDE_FILES.has(decoded)) return false;
		if (PRECACHE_EXCLUDE_PREFIXES.some((prefix) => decoded.startsWith(prefix))) return false;
		if (PRECACHE_EXCLUDE_EXTENSIONS.some((ext) => decoded.toLowerCase().endsWith(ext))) return false;
		return true;
	});

const ASSETS = [...immutablePaths, ...filteredAssetPaths];
const ASSET_SET = new Set(ASSETS);

sw.addEventListener('install', (event) => {
	event.waitUntil(
		(async () => {
			const cache = await caches.open(CACHE);
			await cache.addAll(ASSETS);
			await cache.add('/').catch(() => {});
			await sw.skipWaiting();
		})()
	);
});

sw.addEventListener('activate', (event) => {
	event.waitUntil(
		(async () => {
			const keys = await caches.keys();
			await Promise.all(
				keys.map((key) => {
					if (key !== CACHE && key !== RUNTIME_CACHE) {
						return caches.delete(key);
					}
					return Promise.resolve(false);
				})
			);
			await sw.clients.claim();
		})()
	);
});

sw.addEventListener('fetch', (event) => {
	const { request } = event;
	if (request.method !== 'GET') return;

	const url = new URL(request.url);

	// Runtime cache (StaleWhileRevalidate) for portfolio Cloudinary CDN images
	if (url.origin === 'https://res.cloudinary.com' && url.pathname.startsWith('/np4d7j80/')) {
		event.respondWith(
			(async () => {
				const cache = await caches.open(RUNTIME_CACHE);
				const cached = await cache.match(request);
				const networkPromise = fetch(request)
					.then((response) => {
						if (response.ok || response.type === 'opaque') {
							cache.put(request, response.clone());
						}
						return response;
					})
					.catch(() => cached);

				return cached || (await networkPromise) || Response.error();
			})()
		);
		return;
	}

	if (url.origin !== sw.location.origin) return;

	// Never cache dynamic AI chat API or sub-app demo routes
	if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/apps/')) {
		return;
	}

	// 1. Precached immutable build assets & core static assets -> CacheFirst
	if (ASSET_SET.has(url.pathname)) {
		event.respondWith(
			(async () => {
				const cache = await caches.open(CACHE);
				const cached = await cache.match(url.pathname);
				if (cached) return cached;
				const response = await fetch(request);
				if (response.ok) {
					cache.put(url.pathname, response.clone());
				}
				return response;
			})()
		);
		return;
	}

	// 2. HTML page navigations -> NetworkFirst with offline fallback to cached root
	if (request.mode === 'navigate') {
		event.respondWith(
			(async () => {
				const cache = await caches.open(RUNTIME_CACHE);
				try {
					const response = await fetch(request);
					if (response.ok) {
						cache.put(request, response.clone());
					}
					return response;
				} catch {
					const cached = (await caches.match(request)) || (await caches.match('/'));
					if (cached) return cached;
					return new Response('Offline — Halaman portofolio belum tersedia di cache.', {
						status: 503,
						headers: { 'Content-Type': 'text/plain; charset=utf-8' }
					});
				}
			})()
		);
		return;
	}

	// 3. Other lightweight same-origin assets -> StaleWhileRevalidate (skip heavy PDFs/videos)
	if (PRECACHE_EXCLUDE_EXTENSIONS.some((ext) => url.pathname.toLowerCase().endsWith(ext))) {
		return;
	}

	event.respondWith(
		(async () => {
			const cache = await caches.open(RUNTIME_CACHE);
			const cached = await cache.match(request);
			const networkPromise = fetch(request)
				.then((response) => {
					if (response.ok) {
						cache.put(request, response.clone());
					}
					return response;
				})
				.catch(() => cached);

			return cached || (await networkPromise) || Response.error();
		})()
	);
});
