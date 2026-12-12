import { defineConfig } from 'void/config';

export default defineConfig({
	cloudflare: {
		compatibility_date: '2026-12-12',
		compatibility_flags: ['nodejs_als'],
		name: 'thasmo-youare-website',
		preview_urls: false,
		previews: {},
		routes: [
			{ custom_domain: true, pattern: 'youare.fyi' },
			{ custom_domain: true, pattern: 'www.youare.fyi' },
		],
		workers_dev: false,
	},
	inference: {
		appType: 'static',
		build: 'pnpm build',
		outputDir: 'dist/client',
	},
});
