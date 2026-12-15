import { describe, expect, it } from 'vitest';
import { convertObjectToCss } from '../src/lib/utils/cssUtils.js';

describe('convertObjectToCss', () => {
	it('converts camelCase keys to kebab-case and joins with semicolons', () => {
		expect(convertObjectToCss({ position: 'absolute', zIndex: 9999 })).toBe(
			'position:absolute;z-index:9999'
		);
	});

	it('keeps numeric values as-is', () => {
		expect(convertObjectToCss({ opacity: 0.6, zIndex: 1 })).toBe('opacity:0.6;z-index:1');
	});

	it('drops null and undefined values', () => {
		expect(
			convertObjectToCss({ color: 'red', background: null, border: undefined, width: 100 })
		).toBe('color:red;width:100');
	});

	it('returns an empty string for an empty object', () => {
		expect(convertObjectToCss({})).toBe('');
	});

	it('converts multi-word keys with several capitals', () => {
		expect(convertObjectToCss({ backgroundColor: '#fff', borderTopWidth: 2 })).toBe(
			'background-color:#fff;border-top-width:2'
		);
	});
});
