<script lang="ts">
	import { Loader, type LoaderProps } from 'svelte-loading-overlay';

	interface Props extends LoaderProps {
		/** Minimum height of the demo box, in pixels. */
		minHeight?: number;
	}

	let { minHeight = 320, container: _container, top, bottom, children, ...rest }: Props =
		$props();

	let container = $state<HTMLElement>();
</script>

<div class="canvas" style:min-height="{minHeight}px" bind:this={container}>
	<Loader {...rest} {container} {top} {bottom} {children} />
	<h3>Lorem Ipsum</h3>
	<p>
		Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci
		velit...
	</p>
</div>

<style>
	.canvas {
		position: relative;
		box-sizing: border-box;
		width: min(560px, 90vw);
		padding: 1rem;
		border: 1px solid #ddd;
		border-radius: 8px;
		font-family: sans-serif;
	}
</style>
