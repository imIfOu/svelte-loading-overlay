<script lang="ts">
	import { convertObjectToCss } from '../utils/cssUtils.js';

	interface Props {
		color?: string;
		backgroundColor?: string;
		stroke?: string;
		width?: string;
		height?: string;
		duration?: string;
	}

	let {
		color = '#ff4f00',
		backgroundColor = 'rgba(112,112,112,0.51)',
		stroke = '5px',
		width = '64px',
		height = '64px',
		duration = '0.8s'
	}: Props = $props();

	const shapeStyle = $derived({
		border: stroke + ' solid ' + backgroundColor,
		borderTopColor: color,
		width,
		height,
		animationDuration: duration
	});

	const cssShapeStyle = $derived(convertObjectToCss(shapeStyle));
</script>

<div style={cssShapeStyle} class="spinner spinner--circle-2"></div>

<style>
	.spinner {
		box-sizing: border-box;
		border-radius: 100%;
		border: 10px solid rgba(255, 255, 255, 0.2);
		animation: circle-2-spin 0.8s infinite linear;
	}

	@keyframes circle-2-spin {
		100% {
			transform: rotate(360deg);
		}
	}
</style>
