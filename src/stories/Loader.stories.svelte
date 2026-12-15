<script module lang="ts">
	import preview from '../../.storybook/preview';
	import { Loader, type ShapeName } from 'svelte-loading-overlay';
	import LoaderCanvas from './LoaderCanvas.svelte';
	import CancellableDemo from './CancellableDemo.svelte';
	import FullScreenDemo from './FullScreenDemo.svelte';

	const shapes: ShapeName[] = [
		'RotateSquare',
		'RotateSquare2',
		'CubeShadow',
		'Stretch',
		'Circle',
		'Dot'
	];

	const { Story } = preview.meta({
		title: 'Loader',
		component: Loader,
		tags: ['autodocs'],
		argTypes: {
			component: {
				control: 'select',
				options: ['RotateSquare', 'RotateSquare2', 'CubeShadow', 'Stretch', 'Circle', 'Dot']
			},
			color: { control: 'color' },
			background: { control: 'color' },
			opacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
			active: { control: 'boolean' },
			lockScroll: { control: 'boolean' },
			cancellable: { control: 'boolean' },
			width: { control: 'text' },
			height: { control: 'text' }
		},
		args: {
			component: 'RotateSquare',
			color: '#ff4f00',
			background: '#ffffff',
			opacity: 0.6,
			active: true,
			lockScroll: false,
			cancellable: false
		}
	});
</script>

<Story name="Default">
	{#snippet template(args)}
		<LoaderCanvas {...args} />
	{/snippet}
</Story>

<Story name="RotateSquare" args={{ component: 'RotateSquare' }}>
	{#snippet template(args)}
		<LoaderCanvas {...args} />
	{/snippet}
</Story>

<Story name="RotateSquare2" args={{ component: 'RotateSquare2' }}>
	{#snippet template(args)}
		<LoaderCanvas {...args} />
	{/snippet}
</Story>

<Story name="CubeShadow" args={{ component: 'CubeShadow' }}>
	{#snippet template(args)}
		<LoaderCanvas {...args} />
	{/snippet}
</Story>

<Story name="Stretch" args={{ component: 'Stretch' }}>
	{#snippet template(args)}
		<LoaderCanvas {...args} />
	{/snippet}
</Story>

<Story name="Circle" args={{ component: 'Circle' }}>
	{#snippet template(args)}
		<LoaderCanvas {...args} />
	{/snippet}
</Story>

<Story name="Dot" args={{ component: 'Dot' }}>
	{#snippet template(args)}
		<LoaderCanvas {...args} />
	{/snippet}
</Story>

<Story name="All Shapes">
	{#snippet template(args)}
		<div class="gallery">
			{#each shapes as shape (shape)}
				<figure>
					<LoaderCanvas {...args} component={shape} minHeight={160} />
					<figcaption>{shape}</figcaption>
				</figure>
			{/each}
		</div>
	{/snippet}
</Story>

<Story
	name="Custom Color And Size"
	args={{ component: 'CubeShadow', color: '#2563eb', width: '96px', height: '96px' }}
>
	{#snippet template(args)}
		<LoaderCanvas {...args} />
	{/snippet}
</Story>

<Story name="Top And Bottom Snippets">
	{#snippet template(args)}
		<LoaderCanvas {...args}>
			{#snippet top()}
				<p class="snippet-text">Loading, please wait…</p>
			{/snippet}
			{#snippet bottom()}
				<p class="snippet-text">This can take a few seconds.</p>
			{/snippet}
		</LoaderCanvas>
	{/snippet}
</Story>

<Story name="Custom Children">
	{#snippet template(args)}
		<LoaderCanvas {...args}>
			<div class="custom-loader">Loading…</div>
		</LoaderCanvas>
	{/snippet}
</Story>

<Story name="Cancellable">
	{#snippet template(args)}
		<CancellableDemo {...args} />
	{/snippet}
</Story>

<Story name="Full Screen">
	{#snippet template(args)}
		<FullScreenDemo {...args} />
	{/snippet}
</Story>

<style>
	.gallery {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 1rem;
		font-family: sans-serif;
	}

	.gallery figure {
		margin: 0;
	}

	.gallery figcaption {
		margin-top: 0.5rem;
		text-align: center;
	}

	.snippet-text {
		font-family: sans-serif;
		text-align: center;
	}

	.custom-loader {
		font-family: sans-serif;
		font-size: 1.5rem;
		font-weight: bold;
		animation: pulse 1s ease-in-out infinite alternate;
	}

	@keyframes pulse {
		from {
			opacity: 0.3;
		}
		to {
			opacity: 1;
		}
	}
</style>
