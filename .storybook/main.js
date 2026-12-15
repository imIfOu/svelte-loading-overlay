import { fileURLToPath } from 'node:url';
import { defineMain } from '@storybook/sveltekit/node';

export default defineMain({
	stories: ['../src/stories/**/*.stories.@(js|ts|svelte)', '../src/**/*.mdx'],
	addons: ['@storybook/addon-docs'],
	// This project is a SvelteKit app (the demo), so it needs the
	// @storybook/sveltekit framework; @storybook/svelte-vite refuses
	// SvelteKit projects. (svelte-map-leaflet, a plain library, uses
	// @storybook/svelte-vite instead.)
	framework: '@storybook/sveltekit',
	viteFinal: async (config) => {
		// Stories import the library the way users do, from its package
		// name. Resolve it with an explicit alias to the local source so
		// HMR works on src/lib/ (bare-specifier resolution would point at
		// the built dist/ through the package.json "exports" field).
		config.resolve = config.resolve ?? {};
		config.resolve.alias = {
			...(config.resolve.alias ?? {}),
			'svelte-loading-overlay': fileURLToPath(
				new URL('../src/lib/index.ts', import.meta.url)
			)
		};
		return config;
	}
});
