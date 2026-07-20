import type { StorybookConfig } from '@storybook/sveltekit';

const config: StorybookConfig = {
	stories: ['../src/**/*.stories.@(js|ts|svelte)'],
	staticDirs: ['../static'],
	addons: ['@storybook/addon-svelte-csf'],
	framework: '@storybook/sveltekit',
	managerHead: (head) =>
		`${head}<link rel="icon" type="image/png" href="/brand/svelte-shopframe-favicon-32.png" />`
};
export default config;
