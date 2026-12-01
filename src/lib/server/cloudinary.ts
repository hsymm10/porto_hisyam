import fs from 'node:fs';
import path from 'node:path';
import { v2 as cloudinary } from 'cloudinary';

function loadDotEnvFallback() {
	try {
		process.loadEnvFile?.('.env');
	} catch {
		// Ignore if .env is absent or already loaded
	}

	// Secondary fallback in case process.loadEnvFile is unavailable in the runtime
	if (
		process.env.CLOUDINARY_CLOUD_NAME &&
		process.env.CLOUDINARY_API_KEY &&
		process.env.CLOUDINARY_API_SECRET
	) {
		return;
	}

	try {
		const envPath = path.resolve(process.cwd(), '.env');
		if (!fs.existsSync(envPath)) return;
		const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
		for (const line of lines) {
			const trimmed = line.trim();
			if (!trimmed || trimmed.startsWith('#')) continue;
			const eqIdx = trimmed.indexOf('=');
			if (eqIdx === -1) continue;
			const key = trimmed.slice(0, eqIdx).trim();
			let val = trimmed.slice(eqIdx + 1).trim();
			if (
				(val.startsWith('"') && val.endsWith('"')) ||
				(val.startsWith("'") && val.endsWith("'"))
			) {
				val = val.slice(1, -1);
			}
			if (key && !(key in process.env)) {
				process.env[key] = val;
			}
		}
	} catch {
		// Ignore filesystem errors when running in restricted runtimes
	}
}

function getCloudinaryCredentials() {
	if (
		!process.env.CLOUDINARY_CLOUD_NAME?.trim() ||
		!process.env.CLOUDINARY_API_KEY?.trim() ||
		!process.env.CLOUDINARY_API_SECRET?.trim()
	) {
		loadDotEnvFallback();
	}

	const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
	const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
	const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

	if (!cloudName || !apiKey || !apiSecret) {
		throw new Error(
			'Cloudinary environment variables are not configured properly (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET).'
		);
	}

	return { cloudName, apiKey, apiSecret };
}

export function getCloudinary() {
	const { cloudName, apiKey, apiSecret } = getCloudinaryCredentials();
	cloudinary.config({
		cloud_name: cloudName,
		api_key: apiKey,
		api_secret: apiSecret,
		secure: true
	});
	return cloudinary;
}

// Configure eagerly when credentials are available; keep module import safe if env is injected later
try {
	getCloudinary();
} catch {
	// Defer throwing until getCloudinary() or an API call is invoked
}

export { cloudinary };
