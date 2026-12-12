import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import unocss from 'unocss/astro';
import { voidPlugin } from 'void';

export default defineConfig({
	adapter: cloudflare({
		configPath: './.void-wrangler.jsonc',
		imageService: 'passthrough',
	}),
	base: '/',
	fonts: [
		{
			cssVariable: '--font-space-grotesk',
			name: 'Space Grotesk',
			provider: fontProviders.fontsource(),
			weights: [500],
		},
		{
			cssVariable: '--font-pacifico',
			name: 'Pacifico',
			provider: fontProviders.fontsource(),
			weights: [400],
		},
	],
	integrations: [
		unocss(),
		sitemap(),
	],
	output: 'static',
	session: false,
	site: 'https://youare.fyi/',
	trailingSlash: 'always',
	vite: {
		plugins: [
			voidPlugin(),
		],
	},
});
