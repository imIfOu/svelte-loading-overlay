import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render } from '@testing-library/svelte';
import Loader from '../src/lib/Loader.svelte';
import type { ShapeName } from '../src/lib/shape/index.js';
import LoaderWithSnippets from './helpers/LoaderWithSnippets.svelte';

// The Loader renders its overlay in place (where the component is mounted),
// not inside the `container` prop element: the prop only gates display and
// receives the positioning / scroll-lock classes. Queries for the overlay
// therefore run against the render result's container, while class
// assertions run against the prop element.
function makeTarget(): HTMLDivElement {
	const target = document.createElement('div');
	document.body.appendChild(target);
	return target;
}

// The fade outro is driven by requestAnimationFrame; give it time to finish.
const waitForOutro = () => new Promise((resolve) => setTimeout(resolve, 60));

describe('Loader', () => {
	it('renders nothing when inactive', () => {
		const target = makeTarget();
		const { container } = render(Loader, {
			props: { container: target, active: false, duration: 0 }
		});
		expect(container.querySelector('.svl-overlay')).toBeNull();
		expect(target.classList.contains('svl-container')).toBe(false);
	});

	it('renders nothing when active without a container and not full screen', () => {
		const { baseElement } = render(Loader, { props: { active: true, duration: 0 } });
		expect(baseElement.querySelector('.svl-overlay')).toBeNull();
	});

	it('renders the overlay when active with a container', () => {
		const target = makeTarget();
		const { container } = render(Loader, {
			props: { container: target, active: true, duration: 0 }
		});
		const overlay = container.querySelector('.svl-overlay');
		expect(overlay).not.toBeNull();
		expect(overlay?.querySelector('.svl-content')).not.toBeNull();
		expect(overlay?.querySelector('.svl-background')).not.toBeNull();
		// Default shape.
		expect(overlay?.querySelector('.spinner--rotate-square')).not.toBeNull();
	});

	it('renders the requested shape', () => {
		const target = makeTarget();
		const { container } = render(Loader, {
			props: { container: target, active: true, component: 'Circle', duration: 0 }
		});
		expect(container.querySelector('.spinner--circle-2')).not.toBeNull();
		expect(container.querySelector('.spinner--rotate-square')).toBeNull();
	});

	it('falls back to the default shape for an unknown shape name', () => {
		const target = makeTarget();
		const { container } = render(Loader, {
			props: {
				container: target,
				active: true,
				// Deliberately invalid at runtime to test the fallback; the
				// type system already rejects it, so it is cast here.
				component: 'NonExistent' as unknown as ShapeName,
				duration: 0
			}
		});
		expect(container.querySelector('.spinner--rotate-square')).not.toBeNull();
	});

	it('renders a fixed full-screen overlay on document.body', () => {
		const { container } = render(Loader, {
			props: { active: true, fullScreen: true, duration: 0 }
		});
		const overlay = container.querySelector('.svl-overlay') as HTMLElement | null;
		expect(overlay).not.toBeNull();
		expect(overlay?.style.position).toBe('fixed');
		expect(document.body.classList.contains('svl-container')).toBe(true);
	});

	it('applies the container and lock-scroll classes while shown and removes them after hiding', async () => {
		const target = makeTarget();
		const { rerender } = render(Loader, {
			props: { container: target, active: true, lockScroll: true, duration: 0 }
		});
		expect(target.classList.contains('svl-container')).toBe(true);
		expect(target.classList.contains('svl-lockScroll')).toBe(true);

		await rerender({ container: target, active: false, lockScroll: true, duration: 0 });
		await waitForOutro();
		expect(target.classList.contains('svl-container')).toBe(false);
		expect(target.classList.contains('svl-lockScroll')).toBe(false);
	});

	it('does not lock scrolling when lockScroll is false', () => {
		const target = makeTarget();
		render(Loader, {
			props: { container: target, active: true, lockScroll: false, duration: 0 }
		});
		expect(target.classList.contains('svl-container')).toBe(true);
		expect(target.classList.contains('svl-lockScroll')).toBe(false);
	});

	it('removes the container classes when unmounted', () => {
		const target = makeTarget();
		const { unmount } = render(Loader, {
			props: { container: target, active: true, lockScroll: true, duration: 0 }
		});
		expect(target.classList.contains('svl-container')).toBe(true);
		unmount();
		expect(target.classList.contains('svl-container')).toBe(false);
		expect(target.classList.contains('svl-lockScroll')).toBe(false);
	});

	it('calls oncancel and hides the overlay on Escape when cancellable', async () => {
		const target = makeTarget();
		const oncancel = vi.fn();
		const { container } = render(Loader, {
			props: { container: target, active: true, cancellable: true, oncancel, duration: 0 }
		});
		await fireEvent.keyDown(document.body, { key: 'Escape', keyCode: 27 });
		expect(oncancel).toHaveBeenCalledTimes(1);
		await waitForOutro();
		expect(container.querySelector('.svl-overlay')).toBeNull();
	});

	it('ignores Escape when not cancellable', async () => {
		const target = makeTarget();
		const oncancel = vi.fn();
		const { container } = render(Loader, {
			props: { container: target, active: true, cancellable: false, oncancel, duration: 0 }
		});
		await fireEvent.keyDown(document.body, { key: 'Escape', keyCode: 27 });
		expect(oncancel).not.toHaveBeenCalled();
		expect(container.querySelector('.svl-overlay')).not.toBeNull();
	});

	it('ignores other keys even when cancellable', async () => {
		const target = makeTarget();
		const oncancel = vi.fn();
		const { container } = render(Loader, {
			props: { container: target, active: true, cancellable: true, oncancel, duration: 0 }
		});
		await fireEvent.keyDown(document.body, { key: 'Enter', keyCode: 13 });
		expect(oncancel).not.toHaveBeenCalled();
		expect(container.querySelector('.svl-overlay')).not.toBeNull();
	});

	it('applies the background, opacity and z-index styles', () => {
		const target = makeTarget();
		const { container } = render(Loader, {
			props: {
				container: target,
				active: true,
				background: '#000000',
				opacity: 0.5,
				zIndex: 42,
				duration: 0
			}
		});
		const overlay = container.querySelector('.svl-overlay') as HTMLElement | null;
		expect(overlay?.style.zIndex).toBe('42');
		const background = container.querySelector('.svl-background') as HTMLElement | null;
		expect(background?.style.backgroundColor).toBe('rgb(0, 0, 0)');
		expect(background?.style.opacity).toBe('0.5');
	});

	it('renders top and bottom snippets, and children instead of the shape', () => {
		const target = makeTarget();
		const { container, getByTestId } = render(LoaderWithSnippets, {
			props: { container: target, active: true, duration: 0 }
		});
		expect(getByTestId('top-snippet').textContent).toBe('top content');
		expect(getByTestId('bottom-snippet').textContent).toBe('bottom content');
		expect(getByTestId('child-snippet').textContent).toBe('custom content');
		// A children snippet replaces the shape component.
		expect(container.querySelector('.spinner--rotate-square')).toBeNull();
	});
});
