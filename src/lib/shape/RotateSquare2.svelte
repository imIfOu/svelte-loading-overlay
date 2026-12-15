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
		'--background-color': color,
		width,
		height,
		animationDuration: duration
	});

	const cssShapeStyle = $derived(convertObjectToCss(shapeStyle));
</script>

<div style={cssShapeStyle} class="spinner spinner--rotate-square-2"></div>

<style>
	:root {
		--background-color: #ff4f00;
	}

	.spinner {
		position: relative;
		line-height: 0;
		box-sizing: border-box;
	}

	.spinner:before {
		content: '';
		width: 100%;
		height: 20%;
		min-width: 5px;
		background: #000;
		opacity: 0.1;
		position: absolute;
		bottom: 0%;
		left: 0;
		border-radius: 50%;
		animation: rotate-square-2-shadow 0.5s linear infinite;
	}

	.spinner:after {
		content: '';
		width: 100%;
		height: 100%;
		background: var(--background-color);
		animation: rotate-square-2-animate 0.5s linear infinite;
		position: absolute;
		bottom: 40%;
		left: 0;
		border-radius: 3px;
	}

	@keyframes rotate-square-2-animate {
		17% {
			border-bottom-right-radius: 3px;
		}
		25% {
			transform: translateY(20%) rotate(22.5deg);
		}
		50% {
			transform: translateY(40%) scale(1, 0.9) rotate(45deg);
			border-bottom-right-radius: 50%;
		}
		75% {
			transform: translateY(20%) rotate(67.5deg);
		}
		100% {
			transform: translateY(0) rotate(90deg);
		}
	}
	@keyframes rotate-square-2-shadow {
		0%,
		100% {
			transform: scale(1, 1);
		}
		50% {
			transform: scale(1.2, 1);
		}
	}
</style>
