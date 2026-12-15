<script lang="ts">
	import { fade } from 'svelte/transition';
	import type { Component, Snippet } from 'svelte';
	import { convertObjectToCss } from './utils/cssUtils.js';
	import shapes, { type ShapeName, type ShapeProps } from './shape/index.js';

	export interface LoaderProps {
		/** HTML element that will contain the loader. Defaults to `document.body` when `fullScreen` is set. */
		container?: HTMLElement;
		/** Whether the loader overlay is shown. */
		active?: boolean;
		/** Whether the loader overlay covers the full screen. */
		fullScreen?: boolean;
		/** Whether scrolling is locked on the container while the loader is shown. */
		lockScroll?: boolean;
		/** Whether the loader can be dismissed with the cancel key. */
		cancellable?: boolean;
		/** Key code that triggers cancellation (27 = Escape). */
		cancelKeyCode?: number;
		/** z-index of the overlay. */
		zIndex?: number;
		/** Background color of the overlay. */
		background?: string;
		/** Background opacity of the overlay. */
		opacity?: number;
		/** Fade transition delay (ms). */
		delay?: number;
		/** Fade transition duration (ms). */
		duration?: number;
		/** Name of the loader shape component. */
		component?: ShapeName;
		/** Called when the loader is cancelled with the cancel key. */
		oncancel?: (event: KeyboardEvent) => void;
		/** Content rendered above the loader shape. */
		top?: Snippet;
		/** Content rendered below the loader shape. */
		bottom?: Snippet;
		/** Custom loader content. When provided it replaces the shape component. */
		children?: Snippet;
		/** Any other prop is forwarded to the loader shape component. */
		[key: string]: unknown;
	}

	let {
		container,
		active = $bindable(false),
		fullScreen = false,
		lockScroll = true,
		cancellable = false,
		cancelKeyCode = 27,
		zIndex = 9999,
		background = '#ffffff',
		opacity = 0.6,
		delay = 0,
		duration = 300,
		component = 'RotateSquare',
		oncancel,
		top,
		bottom,
		children,
		...restProps
	}: LoaderProps = $props();

	// Props forwarded to the loader shape component.
	const shapeProps = $derived(restProps as Record<string, string>);

	// Unknown shape names fall back to the default shape instead of rendering
	// nothing (the previous default option was the lowercase 'rotateSquare',
	// which matched no shape).
	const Shape: Component<ShapeProps> = $derived(
		(shapes as Record<string, Component<ShapeProps> | undefined>)[component] ??
			shapes.RotateSquare
	);

	// The overlay is only rendered in the browser: `document` does not exist
	// during SSR, and the previous version crashed the prerender when
	// `fullScreen` was set.
	const targetElement = $derived(
		fullScreen ? (typeof document === 'undefined' ? undefined : document.body) : container
	);
	const display = $derived(active && targetElement !== undefined);

	// While the overlay is shown (including during its fade-out), the target
	// element carries the positioning / scroll-lock classes. The effect
	// cleanup removes them again when the overlay hides, when the target
	// element or `lockScroll` changes, and when the component is destroyed.
	let outroInProgress = $state(false);
	const shown = $derived(display || outroInProgress);

	$effect(() => {
		const element = targetElement;
		if (!shown || !element) return;
		element.classList.add('svl-container');
		if (lockScroll) element.classList.add('svl-lockScroll');
		return () => {
			element.classList.remove('svl-container');
			element.classList.remove('svl-lockScroll');
		};
	});

	function handleKeydown(event: KeyboardEvent) {
		// `keyCode` is deprecated but kept for backwards compatibility with
		// the numeric `cancelKeyCode` prop; `event.key` covers the default
		// Escape key in browsers that no longer report `keyCode`.
		const isCancelKey =
			event.keyCode === cancelKeyCode || (cancelKeyCode === 27 && event.key === 'Escape');
		if (cancellable && isCancelKey) {
			oncancel?.(event);
			active = false;
		}
	}

	const overlayStyle = $derived({
		position: fullScreen ? 'fixed' : 'absolute',
		zIndex
	});

	const backgroundStyle = $derived({
		background,
		opacity
	});

	const cssOverlayStyle = $derived(convertObjectToCss(overlayStyle));
	const cssBackgroundStyle = $derived(convertObjectToCss(backgroundStyle));
</script>

<svelte:window onkeydown={handleKeydown} />

{#if display}
	<div
		class="svl-overlay"
		style={cssOverlayStyle}
		transition:fade={{ delay, duration }}
		onoutrostart={() => {
			outroInProgress = true;
		}}
		onoutroend={() => {
			outroInProgress = false;
		}}
	>
		<div class="svl-background" style={cssBackgroundStyle}></div>
		<div class="svl-content">
			{@render top?.()}
			{#if children}
				{@render children()}
			{:else}
				<Shape {...shapeProps} />
			{/if}
			{@render bottom?.()}
		</div>
	</div>
{/if}

<style>
	:global(.svl-lockScroll) {
		overflow: hidden !important;
	}

	:global(.svl-container) {
		position: relative !important;
	}

	.svl-overlay {
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		bottom: 0;
		left: 0;
		right: 0;
		top: 0;
	}

	.svl-overlay .svl-content {
		position: relative;
	}

	.svl-overlay .svl-background {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		top: 0;
	}
</style>
