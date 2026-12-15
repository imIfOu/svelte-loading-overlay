<script module lang="ts">
	import preview from '../../.storybook/preview';
	import ShowDemo from './ShowDemo.svelte';

	const { Story } = preview.meta({
		title: 'show() API',
		parameters: {
			docs: {
				description: {
					component:
						'The programmatic API: `show(options)` mounts a loader imperatively (fullscreen on `document.body` without a `container`) and returns a handle with `hide()`.'
				}
			}
		},
		argTypes: {
			component: {
				control: 'select',
				options: ['RotateSquare', 'RotateSquare2', 'CubeShadow', 'Stretch', 'Circle', 'Dot']
			},
			color: { control: 'color' },
			background: { control: 'color' },
			opacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } }
		},
		args: {
			component: 'RotateSquare',
			color: '#ff4f00',
			background: '#ffffff',
			opacity: 0.6
		}
	});
</script>

<Story name="Default">
	{#snippet template(args)}
		<ShowDemo {...args} />
	{/snippet}
</Story>

<Story name="Circle In Blue" args={{ component: 'Circle', color: '#2563eb' }}>
	{#snippet template(args)}
		<ShowDemo {...args} />
	{/snippet}
</Story>
