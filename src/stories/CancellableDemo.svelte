<script lang="ts">
	import { Loader, type LoaderProps } from 'svelte-loading-overlay';

	let {
		container: _container,
		active: _active,
		cancellable: _cancellable,
		oncancel: _oncancel,
		...rest
	}: LoaderProps = $props();

	let container = $state<HTMLElement>();
	let active = $state(true);
	let message = $state('Loader is active — press Escape to cancel it.');
</script>

<div class="canvas" bind:this={container}>
	<Loader
		{...rest}
		{container}
		bind:active
		cancellable
		oncancel={() => {
			message = 'Cancelled with the Escape key (the oncancel prop was called).';
		}}
	/>
	<p>{message}</p>
	{#if !active}
		<button
			onclick={() => {
				active = true;
				message = 'Loader is active — press Escape to cancel it.';
			}}
		>
			Show again
		</button>
	{/if}
</div>

<style>
	.canvas {
		position: relative;
		box-sizing: border-box;
		width: min(560px, 90vw);
		min-height: 320px;
		padding: 1rem;
		border: 1px solid #ddd;
		border-radius: 8px;
		font-family: sans-serif;
	}
</style>
