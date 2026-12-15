<script lang="ts">
	import Loader from '#lib/Loader.svelte';
	import type { LoaderProps } from '#lib/Loader.svelte';

	let { ...props }: LoaderProps = $props();
</script>

<Loader {...props}>
	{#snippet top()}
		<p data-testid="top-snippet">top content</p>
	{/snippet}
	{#snippet bottom()}
		<p data-testid="bottom-snippet">bottom content</p>
	{/snippet}
	{#snippet children()}
		<p data-testid="child-snippet">custom content</p>
	{/snippet}
</Loader>
