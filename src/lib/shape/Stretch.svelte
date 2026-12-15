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
		width,
		height
	});

	const rectStyle = $derived({
		backgroundColor: color,
		animationDuration: duration
	});

	const cssShapeStyle = $derived(convertObjectToCss(shapeStyle));
	const cssRectStyle = $derived(convertObjectToCss(rectStyle));
</script>

<div style={cssShapeStyle} class="spinner spinner--stretch">
	<div style={cssRectStyle} class="rect rect-1"></div>
	<div style={cssRectStyle} class="rect rect-2"></div>
	<div style={cssRectStyle} class="rect rect-3"></div>
	<div style={cssRectStyle} class="rect rect-4"></div>
	<div style={cssRectStyle} class="rect rect-5"></div>
</div>

<style>
	.spinner {
		display: inline-block;
		text-align: center;
		font-size: 10px;
	}

	.rect {
		animation: sk-stretchdelay 1.2s ease-in-out infinite;
	}

	.spinner * {
		line-height: 0;
		box-sizing: border-box;
	}

	.spinner > div {
		height: 100%;
		width: 10%;
		display: inline-block;
	}

	.spinner .rect-2 {
		animation-delay: -1.1s;
	}

	.spinner .rect-3 {
		animation-delay: -1s;
	}

	.spinner .rect-4 {
		animation-delay: -0.9s;
	}

	.spinner .rect-5 {
		animation-delay: -0.8s;
	}

	@keyframes sk-stretchdelay {
		0%,
		40%,
		100% {
			transform: scaleY(0.4);
		}

		20% {
			transform: scaleY(1);
		}
	}
</style>
