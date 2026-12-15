<script lang="ts">
	import { show, type LoaderOptions } from 'svelte-loading-overlay';

	let options: LoaderOptions = $props();

	let running = $state(false);

	function run() {
		running = true;
		const loader = show({ ...options, cancellable: true });
		setTimeout(() => {
			loader.hide();
			running = false;
		}, 2500);
	}
</script>

<button onclick={run} disabled={running}>show() for 2.5 seconds</button>
<p>
	Mounts the loader fullscreen on <code>document.body</code> and hides it with the returned
	handle. Press Escape to cancel it early.
</p>

<style>
	p {
		font-family: sans-serif;
	}
</style>
