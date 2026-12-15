import type { Component } from 'svelte';
import RotateSquare from './RotateSquare.svelte';
import RotateSquare2 from './RotateSquare2.svelte';
import CubeShadow from './CubeShadow.svelte';
import Stretch from './Stretch.svelte';
import Circle from './Circle.svelte';
import Dot from './Dot.svelte';

/** Props accepted by every loader shape component. */
export interface ShapeProps {
	color?: string;
	backgroundColor?: string;
	stroke?: string;
	width?: string;
	height?: string;
	duration?: string;
}

export type ShapeName =
	| 'RotateSquare'
	| 'RotateSquare2'
	| 'CubeShadow'
	| 'Stretch'
	| 'Circle'
	| 'Dot';

export const shapes: Record<ShapeName, Component<ShapeProps>> = {
	RotateSquare,
	RotateSquare2,
	CubeShadow,
	Stretch,
	Circle,
	Dot
};

export default shapes;
