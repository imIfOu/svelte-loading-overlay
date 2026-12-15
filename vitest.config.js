import { fileURLToPath } from 'node:url';
import { svelte, vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { svelteTesting } from '@testing-library/svelte/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		// The SvelteKit plugin is not used for tests: the library code only
		// needs the Svelte compiler plus the $lib alias below.
		svelte({ preprocess: vitePreprocess(), configFile: false }),
		svelteTesting()
	],
	resolve: {
		// Mirror the #lib subpath import (package.json "imports") for the
		// test runner; Vite resolves it natively, the alias makes it explicit.
		alias: { '#lib': fileURLToPath(new URL('./src/lib', import.meta.url)) }
	},
	test: {
		include: ['tests/**/*.test.ts'],
		environment: 'jsdom',
		environmentOptions: {
			// Svelte transitions (the fade outro) are driven by requestAnimationFrame;
			// jsdom only fires it with pretendToBeVisual enabled.
			jsdom: { pretendToBeVisual: true }
		},
		setupFiles: ['./tests/setup.ts']
	}
});
