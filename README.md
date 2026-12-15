# Svelte loading overlay

Simple Svelte component to display a custom loading screen.

Requires **Svelte 5** and **Node 22+**.

## Getting Started

Install the dependency:

```bash
npm i svelte-loading-overlay
```

You can use the library in two ways:

### Component

```svelte
<script>
	import Loader from 'svelte-loading-overlay/Loader.svelte';

	let container = $state();
	let active = $state(true);
	let cancellable = $state(true);
	let lockScroll = $state(false);
	let fullScreen = $state(false);
	let selectShape = $state('RotateSquare');
</script>

<div bind:this={container}>
	<Loader
		bind:active
		{cancellable}
		{fullScreen}
		{lockScroll}
		{container}
		component={selectShape}
		color="blue"
	/>
	<h3>Lorem Ipsum</h3>
	<p>
		Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit...
	</p>
</div>
```

### Methods

```js
import { show } from 'svelte-loading-overlay';

const loader = show({
	cancellable: true,
	component: 'RotateSquare',
	color: 'blue'
});

new Promise((resolve) => {
	setTimeout(resolve, 1000);
}).finally(() => loader.hide());
```

## Props

| name | description | type | default |
| --- | --- | --- | --- |
| component | Type of loader component | [see](#loader-component-values) | `RotateSquare` |
| container | HTML element that will contain the loader | `HTMLElement` | `undefined` |
| active | Activate loader overlay | `boolean` | `false` |
| fullScreen | Loader overlay is displayed on the full screen | `boolean` | `false` |
| lockScroll | Disable lock scroll on container if active | `boolean` | `true` |
| cancellable | Dismiss the loader overlay with the cancel key | `boolean` | `false` |
| cancelKeyCode | Key code used to trigger the cancellation | `number` | `27` |
| zIndex | Loader overlay z-index | `number` | `9999` |
| background | Background color | `string` | `#ffffff` |
| opacity | Background opacity | `number` | `0.6` |
| delay | Transition delay (ms) | `number` | `0` |
| duration | Transition duration (ms) | `number` | `300` |
| oncancel | Called with the keyboard event when the loader is cancelled | `(event: KeyboardEvent) => void` | `undefined` |

ℹ️ Any other prop is forwarded to the loader shape component.

#### Loader Component values

| name |
| --- |
| RotateSquare |
| RotateSquare2 |
| CubeShadow |
| Stretch |
| Circle |
| Dot |

## Snippets

| name | description |
| --- | --- |
| top | Content rendered above the loader shape |
| bottom | Content rendered below the loader shape |
| children | Custom loader content; when provided it replaces the shape component |

```svelte
<Loader bind:active {container}>
	{#snippet top()}
		<p>Loading, please wait…</p>
	{/snippet}
</Loader>
```

## API

```ts
import Loader, { show, defaultOptions } from 'svelte-loading-overlay';
import type { LoaderProps, LoaderOptions, ShapeName } from 'svelte-loading-overlay';
```

- `show(options?: LoaderOptions): { hide(): void }` — mounts a loader imperatively.
  Without a `container` it mounts fullscreen on `document.body`. `hide()` removes it.
- `defaultOptions` — the defaults merged by `show()` (`active: true`, `lockScroll: true`,
  `fullScreen: true`, `cancellable: false`, `component: 'RotateSquare'`).

## Breaking changes

Version 1.0.0 updates the library to current Svelte standards and carries the
breaking changes below.

- **Svelte 5 required** (`peerDependencies: svelte ^5.0.0`). Svelte 3/4 are no longer supported.
- **Slots replaced by snippets**: the `top`, `bottom` and default slots are now the
  `top`, `bottom` and `children` snippets.
- **Events replaced by callback props**: `on:cancel` is now the `oncancel` prop.
- **ESM only**, `type: module`; **Node >= 22** required.
- **TypeScript**: the library ships types (`LoaderProps`, `LoaderOptions`, `ShapeName`,
  `ShapeProps`). Unknown shape names fall back to `RotateSquare` instead of rendering nothing.
- The internal `src/lib/utils/watcher.js` helper was removed (it was not public API).

### Bugs fixed

- `show()` with default options rendered an **empty loader**: the default shape was
  the lowercase `'rotateSquare'`, which matched no shape. It is now `'RotateSquare'`,
  and any unknown shape name falls back to `RotateSquare`.
- **SSR crash with `fullScreen`**: the old component read `document.body` during
  render, which threw during SSR/prerender. The overlay now renders only in the browser.
- **Demo `show()` leak**: the demo's reactive block created a new loader on every
  option change without hiding the previous one, leaving orphaned overlays in the DOM.
  It now uses an `$effect` with cleanup.
- Container classes (`svl-container` / `svl-lockScroll`) are now applied only while
  the overlay is shown and are always removed on hide or destroy — previously they
  could be added while the overlay was inactive and left behind.
- `show()` followed immediately by `hide()` no longer leaves the overlay in the DOM.

## Development

```bash
npm install             # install dependencies
npm run dev             # SvelteKit demo app
npm run storybook       # Storybook (component stories, port 6006)
npm run check           # svelte-check (TypeScript + Svelte)
npm test                # Vitest unit tests
npm run package         # build the library into dist/
npm run build           # build the demo app
npm run build-storybook # build the static Storybook into storybook-static/
```
