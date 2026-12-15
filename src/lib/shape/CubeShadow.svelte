<script lang="ts">
	import { convertObjectToCss } from '../utils/cssUtils.js';

	interface Props {
		color?: string;
		width?: string;
		height?: string;
		duration?: string;
	}

	let { color = '#ff4f00', width = '64px', height = '64px', duration = '1.8s' }: Props =
		$props();

	const shapeStyle = $derived({
		backgroundColor: color,
		width,
		height,
		animationDuration: duration
	});

	const cssShapeStyle = $derived(convertObjectToCss(shapeStyle));
</script>

<div style={cssShapeStyle} class="spinner spinner--cube-shadow"></div>

<style>
	.spinner {
		animation: cube-shadow-spinner 1.8s cubic-bezier(0.75, 0, 0.5, 1) infinite;
	}

	@keyframes cube-shadow-spinner {
		50% {
			border-radius: 50%;
			transform: scale(0.5) rotate(360deg);
		}
		100% {
			transform: scale(1) rotate(720deg);
		}
	}
</style>
