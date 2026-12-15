import '@testing-library/svelte/vitest';

// jsdom does not implement the Web Animations API, which Svelte transitions
// (the fade outro of the loader) rely on. Provide a minimal stub that
// completes immediately: setting `onfinish` schedules it on the next
// microtask, so transitions finish instead of hanging.
if (typeof Element !== 'undefined' && !Element.prototype.animate) {
	type StubAnimation = {
		currentTime: number;
		playState: string;
		effect: null;
		finished: Promise<void>;
		cancel: () => void;
		finish: () => void;
		pause: () => void;
		play: () => void;
		reverse: () => void;
		onfinish: ((event: AnimationPlaybackEvent) => void) | null;
	};

	const animateStub = function (this: Element): Animation {
		let onfinishHandler: ((event: AnimationPlaybackEvent) => void) | null = null;
		const animation: StubAnimation = {
			currentTime: 0,
			playState: 'finished',
			effect: null,
			finished: Promise.resolve(),
			cancel: () => {},
			finish: () => {},
			pause: () => {},
			play: () => {},
			reverse: () => {},
			set onfinish(fn: ((event: AnimationPlaybackEvent) => void) | null) {
				onfinishHandler = fn;
				if (fn) queueMicrotask(() => fn(new Event('finish') as AnimationPlaybackEvent));
			},
			get onfinish() {
				return onfinishHandler;
			}
		};
		return animation as unknown as Animation;
	};

	Element.prototype.animate = animateStub as unknown as typeof Element.prototype.animate;
}
