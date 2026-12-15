export type CssStyleValue = string | number | null | undefined;

/**
 * Converts a style object with camelCase keys to a CSS string.
 * Entries with `null` or `undefined` values are dropped.
 *
 * @example
 * convertObjectToCss({ backgroundColor: 'red', zIndex: 10 })
 * // 'background-color:red;z-index:10'
 */
export function convertObjectToCss(styles: Record<string, CssStyleValue>): string {
	return Object.entries(styles)
		.filter(([, value]) => value !== undefined && value !== null)
		.map(
			([key, value]) => `${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}:${value}`
		)
		.join(';');
}
