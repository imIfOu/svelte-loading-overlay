<script lang="ts">
	import { Loader, type LoaderProps } from 'svelte-loading-overlay';

	let {
		container: _container,
		active: _active,
		fullScreen: _fullScreen,
		cancellable: _cancellable,
		...rest
	}: LoaderProps = $props();

	let active = $state(false);

	function showLoader() {
		active = true;
		// Safety net so the overlay never traps the Storybook UI.
		setTimeout(() => {
			active = false;
		}, 4000);
	}
</script>

<button onclick={showLoader}>Show fullscreen loader</button>

<Loader {...rest} fullScreen bind:active cancellable>
	{#snippet bottom()}
		<p class="hint">Press Escape to close (auto-hides after 4 seconds)</p>
	{/snippet}
</Loader>

<style>
	.hint {
		font-family: sans-serif;
		text-align: center;
	}
</style>
