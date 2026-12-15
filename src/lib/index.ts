import { flushSync, mount, unmount } from 'svelte';
import Loader from './Loader.svelte';
import type { LoaderProps } from './Loader.svelte';

export { default as Loader } from './Loader.svelte';
export type { LoaderProps } from './Loader.svelte';
export type { ShapeName, ShapeProps } from './shape/index.js';

/** Options accepted by {@link show}. Same props as {@link Loader}. */
export type LoaderOptions = LoaderProps;

export interface LoaderHandle {
	/** Removes the loader overlay. */
	hide: () => void;
}

/** Default options used by {@link show} (also available on the default export). */
export const defaultOptions: LoaderOptions = {
	active: true,
	lockScroll: true,
	fullScreen: true,
	cancellable: false,
	component: 'RotateSquare',
	container: undefined
};

/**
 * Mounts a loader overlay imperatively and returns a handle to hide it.
 * Without a `container` the loader is mounted fullscreen on `document.body`.
 *
 * @example
 * ```js
 * import { show } from 'svelte-loading-overlay';
 *
 * const loader = show({ component: 'RotateSquare', color: 'blue' });
 * await doSomething();
 * loader.hide();
 * ```
 */
export function show(options: LoaderOptions = {}): LoaderHandle {
	const mergedOptions: LoaderOptions = { ...defaultOptions, ...options };

	if (!mergedOptions.container) {
		mergedOptions.container = document.body;
		mergedOptions.fullScreen = true;
	}

	const instance = mount(Loader, {
		target: mergedOptions.container,
		props: mergedOptions,
		intro: true
	});

	return {
		hide() {
			// Flush pending effects first: if hide() is called synchronously
			// right after show(), the mount effects have not run yet and
			// unmount alone would leave the overlay in the DOM.
			flushSync();
			unmount(instance);
		}
	};
}

export default { Loader, show, defaultOptions };
