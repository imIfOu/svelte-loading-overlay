import { definePreview } from '@storybook/sveltekit';
import addonDocs from '@storybook/addon-docs';

export default definePreview({
	addons: [addonDocs()],
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i
			}
		}
	}
});
