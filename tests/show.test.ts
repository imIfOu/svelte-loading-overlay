import { afterEach, describe, expect, it, vi } from 'vitest';
import { tick } from 'svelte';
import { fireEvent } from '@testing-library/svelte';
import { defaultOptions, show } from '../src/lib/index.js';

const waitForOutro = () => new Promise((resolve) => setTimeout(resolve, 60));

// show() mounts imperatively into document.body, outside of the testing
// library's cleanup: remove any leftover overlay if a test aborts before
// calling hide(), so failures cannot cascade into later tests.
afterEach(() => {
	document.querySelectorAll('.svl-overlay').forEach((el) => el.remove());
	document.body.classList.remove('svl-container', 'svl-lockScroll');
});

describe('show()', () => {
	it('mounts a full-screen loader into document.body by default', async () => {
		const loader = show({ duration: 0 });
		const overlay = document.body.querySelector('.svl-overlay') as HTMLElement | null;
		expect(overlay).not.toBeNull();
		expect(overlay?.style.position).toBe('fixed');
		// The container classes are applied by an effect: flush first.
		await tick();
		expect(document.body.classList.contains('svl-container')).toBe(true);
		loader.hide();
		await tick();
		expect(document.body.querySelector('.svl-overlay')).toBeNull();
		expect(document.body.classList.contains('svl-container')).toBe(false);
	});

	it('renders the default RotateSquare shape (regression: the old default was the lowercase "rotateSquare", which matched no shape and rendered an empty loader)', () => {
		const loader = show({ duration: 0 });
		expect(document.body.querySelector('.spinner--rotate-square')).not.toBeNull();
		loader.hide();
	});

	it('mounts the loader inside the given container instead of the body', async () => {
		const container = document.createElement('div');
		document.body.appendChild(container);
		// show() defaults to fullScreen, which must be turned off explicitly
		// for a contained loader (same as the original implementation).
		const loader = show({ container, fullScreen: false, duration: 0 });
		const overlay = container.querySelector('.svl-overlay') as HTMLElement | null;
		expect(overlay).not.toBeNull();
		expect(overlay?.style.position).toBe('absolute');
		// The overlay is a child of the given container, not of the body.
		expect(overlay?.parentElement).toBe(container);
		loader.hide();
		await tick();
		expect(container.querySelector('.svl-overlay')).toBeNull();
		container.remove();
	});

	it('renders the requested shape', () => {
		const loader = show({ component: 'Dot', duration: 0 });
		// Dot is an SVG (no spinner--* class): three animated circles.
		const svg = document.body.querySelector('.svl-content svg');
		expect(svg).not.toBeNull();
		expect(svg?.getAttribute('viewBox')).toBe('0 0 120 30');
		expect(svg?.querySelectorAll('circle')).toHaveLength(3);
		loader.hide();
	});

	it('hides the loader on Escape when cancellable and calls oncancel', async () => {
		const oncancel = vi.fn();
		const loader = show({ cancellable: true, oncancel, duration: 0 });
		expect(document.body.querySelector('.svl-overlay')).not.toBeNull();
		await fireEvent.keyDown(document.body, { key: 'Escape', keyCode: 27 });
		expect(oncancel).toHaveBeenCalledTimes(1);
		await waitForOutro();
		expect(document.body.querySelector('.svl-overlay')).toBeNull();
		loader.hide();
	});

	it('exposes the default options with the corrected default shape', () => {
		expect(defaultOptions.active).toBe(true);
		expect(defaultOptions.fullScreen).toBe(true);
		expect(defaultOptions.lockScroll).toBe(true);
		expect(defaultOptions.cancellable).toBe(false);
		expect(defaultOptions.component).toBe('RotateSquare');
	});
});
