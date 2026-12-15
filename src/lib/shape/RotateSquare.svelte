<script lang="ts">
	import { convertObjectToCss } from '../utils/cssUtils.js';

	interface Props {
		color?: string;
		width?: string;
		height?: string;
		duration?: string;
	}

	let { color = '#ff4f00', width = '64px', height = '64px', duration = '1.2s' }: Props =
		$props();

	const shapeStyle = $derived({
		backgroundColor: color,
		width,
		height,
		animationDuration: duration
	});

	const cssShapeStyle = $derived(convertObjectToCss(shapeStyle));
</script>

<div style={cssShapeStyle} class="spinner spinner--rotate-square"></div>

<style>
	.spinner {
		display: inline-block;
		animation: rotateplane 1.2s infinite ease-in-out;
	}

	@keyframes rotateplane {
		0% {
			transform: perspective(120px) rotateX(0deg) rotateY(0deg);
		}
		50% {
			transform: perspective(120px) rotateX(-180.1deg) rotateY(0deg);
		}
		100% {
			transform: perspective(120px) rotateX(-180deg) rotateY(-179.9deg);
		}
	}
</style>
